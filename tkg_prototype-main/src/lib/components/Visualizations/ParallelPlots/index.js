import {getDateUsingGranularity, getColumnAndField} from '../../../utils';
import {getValuesWithColor} from '..';
import {BASE_SIZE, BASE_WIDTH, UNDEFINED, UNSET} from '../../constants';

export {ParallelPlotComponent} from './ParallelPlotComponent.react';

const WIDTH_INCREMENT = 60;
const MAX_SIZE = 1500;
const EMPTY_GRAPH = {
    dimensions: [{}],
    layout: {width: BASE_WIDTH, height: BASE_SIZE},
};

const parseOrderingData = (data, dataField) => {
    const tmpDict = {};
    if (
        typeof dataField === UNDEFINED ||
        !dataField.value ||
        dataField.value === UNSET
    ) {
        return tmpDict;
    }

    const {column, field} = getColumnAndField(dataField.value);

    const idx = data.columns.indexOf(column);
    const arrData = data.data;
    const ndIds = arrData.map((row) => row[idx]);
    tmpDict.values = [];
    ndIds.forEach((nid) => {
        if (nid !== undefined) {
            const nd = data.nodes[nid];
            const value = nd[field];
            if (dataField.granularity) {
                tmpDict.values.push(
                    getDateUsingGranularity(value, dataField.granularity)
                );
                tmpDict.label = `${column}.${field}.${dataField.granularity}`;
            } else {
                tmpDict.values.push(value);
                tmpDict.label = `${column}.${field}`;
            }
        }
    });
    return tmpDict;
};

const isNumericString = (value) =>
    typeof value === 'string' && !isNaN(value) && !isNaN(parseFloat(value));

const getProcessedValues = (data, dataField, background, foreground) => {
    const {values, colors} = getValuesWithColor(data, dataField, {
        background,
        foreground,
    });

    // convert numeric strings to numbers
    const processedValues = values.map((value) => {
        if (isNumericString(value)) {
            return parseFloat(value);
        }
        return value;
    });

    return {processedValues, colors};
};

const median = (values) => {
    const sorted = [...values].sort((a, b) => a - b);
    const mid = Math.floor(sorted.length / 2);
    return sorted.length % 2 !== 0
        ? sorted[mid]
        : (sorted[mid - 1] + sorted[mid]) / 2;
};

const createGraph = (config, size, data, preview) => {
    const type = config.graphType.id;
    const height = size && size.height ? size.height : BASE_SIZE;
    const width =
        size && size.width
            ? size.width
            : Math.min(
                  BASE_SIZE + config.ordering.length * WIDTH_INCREMENT,
                  MAX_SIZE
              );

    const layout = {
        width,
        height,
        automargin: true,
    };

    const dimensions = [];
    config.ordering.forEach((order) => {
        const tmpDict = parseOrderingData(data, order);
        if (preview) {
            tmpDict.label = '';
        }
        dimensions.push(tmpDict);
    });

    return {
        type,
        dimensions,
        layout,
        hoveron: 'color',
        hoverinfo: 'all',
        labelfont: {size: 14},
    };
};

const createNumericColorscale = (normalizedValues, colors) => {
    const colorScaleEntries = [];
    const seen = new Set();
    for (let i = 0; i < normalizedValues.length; i++) {
        const key = normalizedValues[i];
        if (!seen.has(key)) {
            seen.add(key);
            colorScaleEntries.push([key, colors[i]]);
        }
    }

    colorScaleEntries.sort((a, b) => a[0] - b[0]);

    return colorScaleEntries;
};

const createCategoricalColorscale = (uniqueColors, normalizedValues) => {
    const colorscale = [];

    if (uniqueColors.length === 1) {
        return [
            [0, uniqueColors[0]],
            [1, uniqueColors[0]],
        ];
    }

    const segmentWidth = 1 / uniqueColors.length;

    uniqueColors.forEach((uniqueColor, i) => {
        const startPos = i * segmentWidth;
        const endPos = (i + 1) * segmentWidth;

        if (i > 0) {
            colorscale.push([startPos, uniqueColor]);
        } else {
            // First segment starts at 0
            colorscale.push([0, uniqueColor]);
        }

        const position = i === uniqueColors.length - 1 ? 1 : endPos;
        colorscale.push([position, uniqueColor]);
    });

    return colorscale;
};

const createColorbar = (tickmode, tickvals, ticktext) => {
    return {
        tickmode,
        tickvals,
        ticktext,
        ticks: 'outside',
        x: 1.05,
        xpad: 10,
        len: 0.9,
        yanchor: 'middle',
        thickness: 20,
    };
};

const createNumericalProps = (processedValues, colors) => {
    const numericValues = processedValues;
    const minVal = Math.min(...numericValues);
    const maxVal = Math.max(...numericValues);
    const medianVal = median(numericValues);

    const normalizedValues = numericValues.map(
        (value) => (value - minVal) / (maxVal - minVal)
    );

    const colorscale = createNumericColorscale(normalizedValues, colors);

    const medianNorm = (medianVal - minVal) / (maxVal - minVal);

    const colorbar = createColorbar(
        'array',
        [0, medianNorm, 1],
        [minVal.toFixed(2), medianVal.toFixed(2), maxVal.toFixed(2)]
    );

    return {
        normalizedValues,
        colorscale,
        colorbar,
    };
};

const createCategoricalProps = (processedValues, colors) => {
    // extract unique categories and assign indices

    const uniqueCategories = [...new Set(processedValues)];
    const numCategories = uniqueCategories.length;
    const categoryToIndex = {};
    uniqueCategories.forEach((category, index) => {
        categoryToIndex[category] =
            numCategories > 1 ? index / (numCategories - 1) : 0;
    });

    const colorIndices = processedValues.map((value) => categoryToIndex[value]);

    // get the colors for each unique category
    const uniqueColors = uniqueCategories.map((category) => {
        // get the first occurrence of the color for this category
        const index = processedValues.indexOf(category);
        return colors[index];
    });

    const normalizedValues = uniqueCategories.map(
        (category) => categoryToIndex[category]
    );

    const midpoints = [];
    for (let i = 0; i < normalizedValues.length - 1; i++) {
        midpoints.push((normalizedValues[i] + normalizedValues[i + 1]) / 2);
    }

    const colorscale = createCategoricalColorscale(
        uniqueColors,
        normalizedValues
    );

    // Create equally spaced tick marks centered in each category's segment
    const tickvals = [];
    const segmentWidth = 1 / uniqueCategories.length;

    uniqueCategories.forEach((_, i) => {
        // Center of each segment
        tickvals.push((i + 0.5) * segmentWidth);
    });

    const colorbar = createColorbar('array', tickvals, uniqueCategories);

    return {
        colorIndices,
        colorscale,
        colorbar,
    };
};

const updateGraphLine = (graph, indices, colorscale, colorbar) => {
    return {
        ...graph,
        line: {
            color: indices,
            colorscale,
            showscale: true,
            colorbar,
        },
    };
};

export const parallelDict = (data, config, size, preview) => {
    if (data && data.data && data.nodes) {
        if (config.hasOwnProperty('ordering')) {
            if (config.ordering.length === 0) {
                return EMPTY_GRAPH;
            }

            let graph = createGraph(config, size, data, preview);

            if (config.color) {
                // Exit here if no config color value
                if (
                    typeof config.color === UNDEFINED ||
                    !config.color.value ||
                    config.color.value === UNSET
                ) {
                    return graph;
                }

                const {processedValues, colors} = getProcessedValues(
                    data,
                    config.color,
                    config.background,
                    config.foreground
                );

                // determine if data is numerical or categorical
                const isNumerical = processedValues.every(
                    (value) => typeof value === 'number'
                );

                if (isNumerical) {
                    const {normalizedValues, colorscale, colorbar} =
                        createNumericalProps(processedValues, colors);

                    graph = updateGraphLine(
                        graph,
                        normalizedValues,
                        colorscale,
                        colorbar
                    );
                } else {
                    // categorical data
                    const {colorIndices, colorscale, colorbar} =
                        createCategoricalProps(processedValues, colors);

                    graph = updateGraphLine(
                        graph,
                        colorIndices,
                        colorscale,
                        colorbar
                    );
                }
            }
            return graph;
        }
    }
    return EMPTY_GRAPH;
};
