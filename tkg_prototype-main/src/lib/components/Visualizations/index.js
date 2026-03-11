import {extent, every, InternSet} from 'd3-array';
import {scaleLinear, scaleSqrt, scaleOrdinal, scaleSequential} from 'd3-scale';
import {schemeCategory10, interpolateOranges} from 'd3-scale-chromatic';
import {
    getLabel,
    getAttribute,
    getAttributeString,
    getDateUsingGranularity,
    getDateUsingGranularityString,
} from '../../utils';
import {convertToRgba} from '../../utils/colors';
import {
    B_NOT_F,
    FOREGROUND_BACKGROUND,
} from '../ForegroundVsBackground/constants';
import {
    UNSET,
    UNDEFINED,
    DEFAULT_NODE_COLOR,
    COLOR,
    OPACITY,
    FOREGROUND_SIZE,
} from '../constants';

const reorder = require('reorder.js');

export const computeNodeOrder = (hyperEdges, NODES = 'nodes') => {
    let nodes = {};
    const links = [];

    hyperEdges.forEach((source) => {
        nodes[source._id] = source;

        source[NODES].forEach((target) => {
            nodes[target.data._id] = target;
            links.push({source, target});
        });
    });

    nodes = Object.values(nodes);
    nodes.forEach((v, i) => {
        v.index = i;
    });

    const graph = reorder.graph().nodes(nodes).links(links).init();
    const order = reorder.spectral_order(graph);

    return order.map((i) => nodes[i]);
};

export const parseFieldData = (data, axis) => {
    let result = [];

    if (typeof axis !== UNDEFINED && axis.value && axis.value !== UNSET) {
        const column = axis.column;
        const fieldName = axis.field;
        const idx = data.columns.indexOf(column);

        if (column && fieldName && idx > -1) {
            const granularity = axis.granularity;

            result = data.data.map((row) => {
                let value = data.nodes[row[idx]][fieldName];
                if (granularity) {
                    value = getDateUsingGranularity(value, granularity);
                }
                return value;
            });
        }
    }
    return result;
};

export const parseBackgroundNodes = (data, axis) => {
    let result = [];

    if (typeof axis !== UNDEFINED && axis.value && axis.value !== UNSET) {
        const column = axis.column;
        const idx = data.columns.indexOf(column);

        if (column && idx > -1) {
            const fieldName = axis.field;
            result = data.data.map((row) => {
                const value =
                    data.nodes[row[idx]][FOREGROUND_BACKGROUND] === B_NOT_F
                        ? data.nodes[row[idx]][fieldName]
                        : '';
                return value;
            });
        }
    }
    return result;
};

export const createLayoutTitle = (axis) => {
    return axis
        ? {
              title: `${axis.column} ${axis.field}${
                  axis.granularity ? ` (${axis.granularity})` : ''
              }`,
          }
        : {title: ''};
};

export const createGetDate = (date, columns) => {
    const [dateColName, dateFieldName] = date.split('.');
    const dateColIdx = columns.indexOf(dateColName);
    const getDate = (d, dateGranularity) => {
        const date = new Date(d[dateColIdx].data[dateFieldName]);
        return {
            date,
            dateGranular: getDateUsingGranularity(date, dateGranularity),
            dateGranularString: getDateUsingGranularityString(
                date,
                dateGranularity
            ),
        };
    };

    return [dateColIdx, getDate];
};

export const createEncoders = ({
    nodes,
    nodeLabel = {},
    nodeColor,
    defaultNodeColor = DEFAULT_NODE_COLOR,
    colorScheme = schemeCategory10,
    colorInterpolation = interpolateOranges,
    cmin,
    cmax,
    opacity,
    background,
    foreground,
}) => {
    // by default, color scheme is categorical
    let colors = scaleOrdinal(colorScheme);

    // check if data is all numerical
    const colorDomain =
        nodeColor === undefined
            ? []
            : new InternSet(
                  nodes
                      .map((d) => {
                          if (d.granularity) {
                              return getDateUsingGranularity(
                                  getAttribute(d.data, nodeColor),
                                  d.granularity
                              );
                          }
                          return getAttribute(d.data, nodeColor);
                      })
                      .filter((d) => d !== undefined)
              );

    every(colorDomain, (d) => {
        const answer = !isNaN(parseFloat(d));
        return answer;
    });

    if (nodeColor && every(colorDomain, (d) => !isNaN(parseFloat(d)))) {
        // if data is numerical, setup a sequential scheme
        const [dmin, dmax] = extent(colorDomain);
        const scale = scaleLinear().domain([
            cmin === undefined ? dmin : cmin,
            cmax === undefined ? dmax : cmax,
        ]);

        const cmap = scaleSequential(colorInterpolation);

        colors = (d) => cmap(scale(d));
    }

    const getNodeColor = (d) => {
        // default color uses label
        if (nodeColor === undefined) {
            return colors(getLabel(d.data));
        }

        let attr = undefined;
        // check for granularity
        if (d.granularity) {
            attr = getDateUsingGranularity(
                getAttribute(d.data, nodeColor),
                d.granularity
            );
        } else {
            attr = getAttribute(d.data, nodeColor);
        }

        const attrColor = colors(attr);
        let color =
            attr !== undefined && attrColor ? attrColor : defaultNodeColor;

        if (opacity) {
            if (d.data[opacity.field] === opacity.value) {
                color = convertToRgba(color, opacity.alpha);
            }
        } else if (background?.color || foreground?.color) {
            if (
                background?.color &&
                d.data[background.field] === background.value
            ) {
                color = background.color;
            }

            if (
                foreground?.color &&
                d.data[foreground.field] === foreground.value
            ) {
                color = foreground.color;
            }
        }

        return color;
    };

    const getNodeText = (d) => getAttributeString(d.data, nodeLabel);

    return {getNodeText, getNodeColor};
};

export const createNodeSizeEncoder = ({
    nodes,
    nodeSize,
    smin,
    smax,
    rmin = 0,
    rmax = 20,
    defaultNodeSize = 10,
}) => {
    if (nodeSize === undefined) {
        return () => rmax;
    }

    const [dmin, dmax] = extent(nodes, (d) => getAttribute(d.data, nodeSize));

    const sizeScale = scaleSqrt()
        .domain([
            smin === undefined ? dmin : smin,
            smax === undefined ? dmax : smax,
        ])
        .range([rmin, rmax]);

    return (d) => sizeScale(getAttribute(d, nodeSize)) || defaultNodeSize;
};

// takes a UDS and a field and returns a list of proper colors
// But we need it to be a dictionary
export const getValuesWithColor = (data, dataField, options = {}) => {
    const {withGranularity, background, foreground} = options;

    const values = [];
    let colors = [];

    const valueColorMap = {};

    if (dataField && dataField.value) {
        const valueParts = dataField.value.split(':');

        if (valueParts.length > 1) {
            const column = dataField.value.split(':')[0];
            const field = dataField.value.split(':')[1].split('.')[1];
            const label = dataField.value.split(':')[1].split('.')[0];
            const idx = data.columns.indexOf(column);
            const arrData = data.data;
            const ndIds = arrData.map((row) => row[idx]);
            const labelAccessor = {
                [label.charAt(0).toUpperCase() + label.slice(1)]: field,
            };
            const nodes = [];
            ndIds.forEach((nid) => {
                const tmpDict = {};
                const nd = data.nodes[nid];
                tmpDict.data = nd;

                if (nd) {
                    const value = nd[field];
                    nodes.push(tmpDict);

                    if (withGranularity && dataField.granularity) {
                        tmpDict.granularity = dataField.granularity;
                        values.push(
                            getDateUsingGranularity(
                                value,
                                dataField.granularity
                            )
                        );
                    } else {
                        values.push(value);
                    }
                }
            });

            const encoders = createEncoders({
                nodes,
                nodeColor: labelAccessor,
                background,
                foreground,
            });

            colors = nodes.map((d) => encoders.getNodeColor(d));

            values.forEach((value, index) => {
                if (!valueColorMap.hasOwnProperty(value)) {
                    valueColorMap[value] = colors[index];
                }
            });
        }
    }

    return {valueColorMap, values, colors};
};

export const sortData = (x, y) => {
    const combined = x.map((val, idx) => ({x: val, y: y[idx]}));
    combined.sort((a, b) => a.x - b.x);
    return {
        x: combined.map((point) => point.x),
        y: combined.map((point) => point.y),
    };
};

export const addNormalTraces = (
    xData,
    yData,
    data = [],
    configProp,
    uniqueValues = [],
    traces = [],
    getItem = () => ({})
) => {
    uniqueValues.forEach((value) => {
        const indices = data
            .map((v, i) => (v === value ? i : -1))
            .filter((i) => i !== -1);
        const traceX = indices.map((i) => xData[i]);
        const traceY = indices.map((i) => yData[i]);
        traces.push({
            ...getItem(traceX, traceY, configProp || value),
            ...{name: value},
        });
    });
};

export const getBackgroundItems = (backgroundData = []) => {
    const uniqueBackgroundItems = [
        ...new Set(backgroundData.filter((item) => !!item)),
    ];

    const backgroundIndices = [];
    const backgroundItems = [];

    uniqueBackgroundItems.forEach((item) => {
        const indices = backgroundData
            .map((value, i) => {
                let result = undefined;
                const match = value === item;

                if (match) {
                    result = i;
                    backgroundIndices.push(i);
                }

                return result;
            })
            .filter((info) => info !== undefined);

        backgroundItems.push({value: item, indices});
    });

    return {
        backgroundItems,
        backgroundIndices,
    };
};

export const addForegroundTraces = (
    xData,
    yData,
    uniqueValues = [],
    data = [],
    backgroundIndices = [],
    background,
    configProp,
    traces = [],
    getItem = () => ({})
) => {
    uniqueValues.forEach((value) => {
        const indices = data
            .map((v, i) =>
                !backgroundIndices.includes(i) && v === value ? i : -1
            )
            .filter((i) => i !== -1);
        const traceX = indices.map((i) => xData[i]);
        const traceY = indices.map((i) => yData[i]);

        const {foregroundSize} = background;
        const foregroundOptions = foregroundSize ? {foregroundSize} : undefined;

        traces.push({
            ...getItem(traceX, traceY, configProp || value, foregroundOptions),
            ...{name: value},
        });
    });
};

export const addBackgroundTraces = (
    xData,
    yData,
    backgroundItems = [],
    background,
    configProp,
    traces = [],
    getItem = () => ({})
) => {
    backgroundItems.forEach((item) => {
        const backgroundTraceX = item.indices.map((i) => xData[i]);
        const backgroundTraceY = item.indices.map((i) => yData[i]);

        // This avoids passing foregroundSize into getTraceItem for the background traces.
        const {foregroundSize, ...backgroundOptions} = background;

        traces.push({
            ...getItem(
                backgroundTraceX,
                backgroundTraceY,
                configProp || item.value,
                backgroundOptions
            ),
            ...{name: item.value},
        });
    });
};

export const getBackground = (fgbg, configProp, uds) => {
    const backgroundData = fgbg ? parseBackgroundNodes(uds, configProp) : [];

    let background = undefined;

    if (fgbg && backgroundData.length) {
        background = {
            data: backgroundData,
        };

        if (fgbg.grayscale) {
            background[COLOR] = '#cccccc';
        }

        if (fgbg.opacity) {
            background[OPACITY] = fgbg.opacity;
        }

        if (fgbg.foregroundSize) {
            background[FOREGROUND_SIZE] = fgbg.foregroundSize;
        }
    }

    return background;
};
