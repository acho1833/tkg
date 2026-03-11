export {ScatterplotComponent} from './ScatterplotComponent.react';
import {
    BASE_SIZE,
    UNSET,
    MARKERS,
    MARKER,
    LINES,
    LINE,
    LINES_MARKERS,
    COLOR,
    OPACITY,
    FOREGROUND_SIZE,
    FILL_OPACITY,
} from '../../constants';
import {
    parseFieldData,
    parseBackgroundNodes,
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
const EMPTY_GRAPH = {
    dimensions: [{}],
    layout: {width: BASE_SIZE, height: BASE_SIZE},
};

const applyItemStyle = (item, markerTypes = [], attributes = {}) => {
    markerTypes.forEach((markerType) => {
        item[markerType] = {};

        Object.keys(attributes).forEach((key) => {
            if (attributes[key]) {
                item[markerType][key] = attributes[key];
            }
        });
    });
};

const applyForegroundSize = (item, foregroundSize, markerTypes = []) => {
    if (foregroundSize) {
        markerTypes.forEach((markerType) => {
            Object.keys(markerType).forEach((key) => {
                item[key] = {...item, ...markerType[key]};
            });
        });
    }
};

const LARGE_WIDTH = 6;
const LARGE_SIZE = 12;

const getTraceItem = (
    xData,
    yData,
    lineStyle = MARKERS,
    backgroundOptions = {}
) => {
    const sortedData = sortData(xData, yData);
    const item = {
        x: sortedData.x,
        y: sortedData.y,
        type: 'scatter',
        mode: lineStyle === LINES ? LINES_MARKERS : lineStyle,
    };

    const {color, opacity, foregroundSize} = backgroundOptions;

    if (color || opacity || foregroundSize) {
        const backgroundOpacity = opacity || 1;

        switch (lineStyle) {
            case LINES_MARKERS: {
                applyItemStyle(item, [LINE, MARKER], {
                    color,
                    [FILL_OPACITY]: backgroundOpacity,
                });
                applyForegroundSize(item, foregroundSize, [
                    {[LINE]: {width: LARGE_WIDTH}},
                    {[MARKER]: {size: LARGE_SIZE}},
                ]);
                break;
            }
            case LINES: {
                applyItemStyle(item, [LINE], {
                    color,
                    [FILL_OPACITY]: backgroundOpacity,
                });
                applyForegroundSize(item, foregroundSize, [
                    {[LINE]: {width: LARGE_WIDTH}},
                ]);
                break;
            }
            default: {
                applyItemStyle(item, [MARKER], {
                    color,
                    [FILL_OPACITY]: backgroundOpacity,
                });
                applyForegroundSize(item, foregroundSize, [
                    {[MARKER]: {size: LARGE_SIZE}},
                ]);
            }
        }
    }

    return item;
};

const createTraces = (xData, yData, colorData, lineStyle, background = {}) => {
    const traces = [];
    if (colorData.length > 0) {
        const uniqueColors = [...new Set(colorData)];

        const {data: backgroundData = []} = background;

        if (!backgroundData.length) {
            addNormalTraces(
                xData,
                yData,
                colorData,
                lineStyle,
                uniqueColors,
                traces,
                getTraceItem
            );
        } else {
            // use fgbg

            const {backgroundItems, backgroundIndices} =
                getBackgroundItems(backgroundData);

            addForegroundTraces(
                xData,
                yData,
                uniqueColors,
                colorData,
                backgroundIndices,
                background,
                lineStyle,
                traces,
                getTraceItem
            );

            addBackgroundTraces(
                xData,
                yData,
                backgroundItems,
                background,
                lineStyle,
                traces,
                getTraceItem
            );
        }
    } else {
        traces.push(getTraceItem(xData, yData, lineStyle));
    }
    return traces;
};

const createLayout = (xCategories, yCategories, xAxis, yAxis, size) => {
    const width = size
        ? size.width
        : Math.min(BASE_SIZE + xCategories.length * WIDTH_INCREMENT, MAX_WIDTH);
    const height = size
        ? size.height
        : Math.min(
              BASE_SIZE + yCategories.length * HEIGHT_INCREMENT,
              MAX_HEIGHT
          );

    const xAxisConfig = createLayoutTitle(xAxis);
    const yAxisConfig = createLayoutTitle(yAxis);

    return {
        width,
        height,
        automargin: true,
        xaxis: xAxisConfig,
        yaxis: yAxisConfig,
    };
};

export const scatterplotDict = (uds, config, size, fgbg) => {
    const {xAxis, yAxis, lineColor, lineStyle} = config;
    if (
        !xAxis ||
        !yAxis ||
        (xAxis && xAxis.value === UNSET) ||
        (yAxis && yAxis.value === UNSET)
    ) {
        return EMPTY_GRAPH;
    }

    const xData = parseFieldData(uds, xAxis);
    const yData = parseFieldData(uds, yAxis);
    const colorData = lineColor ? parseFieldData(uds, lineColor) : [];

    const background = getBackground(fgbg, lineColor, uds);

    const traces = createTraces(xData, yData, colorData, lineStyle, background);

    const xCategories = [...new Set(xData)];
    const yCategories = [...new Set(yData)];
    const layout = createLayout(xCategories, yCategories, xAxis, yAxis, size);

    return {
        data: traces,
        layout,
    };
};
