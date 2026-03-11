export {BarChartComponent} from './BarChartComponent.react';
import {BASE_SIZE, UNDEFINED, UNSET, GROUP, OVERLAY} from '../../constants';
import {
    parseFieldData,
    createLayoutTitle,
    sortData,
    getBackground,
    getBackgroundItems,
    addNormalTraces,
    addForegroundTraces,
    addBackgroundTraces,
} from '..';

const WIDTH_INCREMENT = 15;
const HEIGHT_INCREMENT = 60;
const MAX_WIDTH = 1500;
const MAX_HEIGHT = 600;
const OVERLAY_MAX_OPACITY = 0.7;
const OVERLAY_MIN_OPACITY = 0.3;
const BARGAP = 0.2;
const BARGROUPGAP = 0.05;
const MAX_TICK_GROUPS = 10;

const EMPTY_GRAPH = {
    dimensions: [{}],
    layout: {width: BASE_SIZE, height: BASE_SIZE},
};

const aggregateData = (x, y) => {
    const aggregated = {};
    x.forEach((val, idx) => {
        if (!aggregated[val]) {
            aggregated[val] = 0;
        }
        const yValue = typeof y[idx] === 'string' ? parseFloat(y[idx]) : y[idx];
        aggregated[val] += yValue;
    });
    return {
        x: Object.keys(aggregated),
        y: Object.values(aggregated),
    };
};

const createTrace = (xData, yData, name = '', backgroundOptions = {}) => {
    const sortedData = sortData(xData, yData);
    const finalData =
        yData.length > 0
            ? aggregateData(sortedData.x, sortedData.y)
            : sortedData;
    const item = {
        x: finalData.x,
        y: finalData.y,
        type: yData.length > 0 ? 'bar' : 'histogram',
        name,
    };

    const {color, opacity} = backgroundOptions;

    if (color || opacity) {
        item['marker'] = {};

        if (color) {
            item['marker']['color'] = color;
        }

        if (opacity) {
            item['marker']['opacity'] = opacity;
        }
    }

    return item;
};

const createTraces = (xData, yData, facetData, barMode, background = {}) => {
    const traces = [];
    if (facetData.length > 0) {
        const uniqueFacets = [...new Set(facetData)];

        const {data: backgroundData = []} = background;

        if (!backgroundData.length) {
            addNormalTraces(
                xData,
                yData,
                facetData,
                null,
                uniqueFacets,
                traces,
                createTrace
            );
        } else {
            // use fgbg

            const {backgroundItems, backgroundIndices} =
                getBackgroundItems(backgroundData);

            addForegroundTraces(
                xData,
                yData,
                uniqueFacets,
                facetData,
                backgroundIndices,
                background,
                null,
                traces,
                createTrace
            );

            addBackgroundTraces(
                xData,
                yData,
                backgroundItems,
                background,
                null,
                traces,
                createTrace
            );
        }
    } else {
        traces.push(createTrace(xData, yData));
    }

    if (barMode && barMode === OVERLAY) {
        const opacityIncrement =
            (OVERLAY_MAX_OPACITY - OVERLAY_MIN_OPACITY) / (traces.length - 1);
        traces.forEach((trace, index) => {
            trace.opacity = OVERLAY_MIN_OPACITY + index * opacityIncrement;
        });
    }
    return traces;
};

const createLayout = (xAxis, yAxis, xCategories, size, barMode) => {
    const width = size
        ? size.width
        : Math.min(BASE_SIZE + xCategories.length * WIDTH_INCREMENT, MAX_WIDTH);
    const height = size
        ? size.height
        : Math.min(
              BASE_SIZE + xCategories.length * HEIGHT_INCREMENT,
              MAX_HEIGHT
          );

    const xAxisConfig = createLayoutTitle(xAxis);

    if (xCategories.length <= MAX_TICK_GROUPS) {
        xAxisConfig.tickvals = xCategories;
    }

    const yAxisConfig = createLayoutTitle(yAxis);

    return {
        width,
        height,
        automargin: true,
        barmode: barMode ? barMode : GROUP,
        bargap: yAxis && yAxis.id ? BARGAP : 0,
        bargroupgap: yAxis && yAxis.id ? BARGROUPGAP : 0,
        xaxis: xAxisConfig,
        yaxis: yAxisConfig,
    };
};

export const barDict = (uds, config, size, fgbg) => {
    const {xAxis, yAxis, facet, barMode} = config;

    if (xAxis === UNDEFINED || !xAxis || xAxis === UNSET) {
        return EMPTY_GRAPH;
    }

    const xData = parseFieldData(uds, xAxis);
    const yData = yAxis ? parseFieldData(uds, yAxis) : [];
    const facetData = facet ? parseFieldData(uds, facet) : [];

    const background = getBackground(fgbg, facet, uds);

    const traces = createTraces(xData, yData, facetData, barMode, background);

    const xCategories = [...new Set(xData)];
    const layout = createLayout(xAxis, yAxis, xCategories, size, barMode);
    return {
        data: traces,
        layout,
    };
};
