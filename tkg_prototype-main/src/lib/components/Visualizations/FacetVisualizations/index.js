import {
    F,
    B,
    F_AND_B,
    F_NOT_B,
    B_NOT_F,
} from '../../ForegroundVsBackground/constants';
import {
    AGG_BY,
    AGG_HOW,
    SCATTER_DOTS_COLOR,
    X_AXIS,
    Y_AXIS,
    GRANULARITY,
} from '../../constants';
export {FacetVisualization} from './FacetVisualization.react';
import {processHeatmap} from './heatmap';
import {processScatterplot} from './scatterplot';

/**
 * Determines if a given string represents a valid date.
 *
 * @param {string} dateString - The string to validate as a date.
 * @returns {boolean} - True if the string is a valid date, otherwise false.
 */
export const isDateStringValid = (dateString) => {
    if (dateString === '0' || parseFloat(dateString) < 100) {
        return false;
    }
    const date = new Date(dateString);
    // const date = parse(dateString, 'yyyy-MM-dd', new Date());
    return date instanceof Date && !isNaN(date);
};

/**
 * Determines if a given string can be interpreted as a number.
 *
 * @param {string} str - The string to validate as a number.
 * @returns {boolean} - True if the string represents a number, otherwise false.
 */
const isNumberStringValid = (str) => {
    return !isNaN(str) && !isNaN(parseFloat(str));
};

/**
 * Sorts a list based on its detected content type.
 *
 * If the list contains mostly valid dates, it is sorted chronologically.
 * If it contains mostly numbers (as strings), it's sorted numerically.
 * Otherwise, it's sorted alphabetically as strings.
 *
 * If the string "Not Found" is present in the list, it is placed at the end of the list.
 *
 * @param {Array} theList - The list to be sorted.
 * @returns {Array} - The sorted list.
 */
export const sortList = (theList) => {
    let numCount = 0;
    let dateCount = 0;
    const NOT_FOUND_STRING = 'Not Found';

    // Determine the type of values in the list
    theList.forEach((item) => {
        if (isDateStringValid(item)) {
            dateCount++;
        }
        if (isNumberStringValid(item)) {
            numCount++;
        }
    });

    const baseSort = (a, b, compareFn) => {
        if (a === NOT_FOUND_STRING) {
            return 1;
        }
        if (b === NOT_FOUND_STRING) {
            return -1;
        }
        return compareFn(a, b);
    };

    if (dateCount > numCount && dateCount > theList.length / 2) {
        // Sort as dates if most items are valid date strings
        return theList
            .slice()
            .sort((a, b) =>
                baseSort(a, b, (x, y) => new Date(x) - new Date(y))
            );
    } else if (numCount > dateCount && numCount > theList.length / 2) {
        // Sort as numbers if most items are numbers
        return theList
            .slice()
            .sort((a, b) =>
                baseSort(a, b, (x, y) => parseFloat(x) - parseFloat(y))
            );
    }

    // Fallback to alphabetic sort for string lists
    return theList
        .slice()
        .sort((a, b) => baseSort(a, b, (x, y) => x.localeCompare(y)));
};

const createAxisDictionary = () => {
    const newDict = {
        // what are the field values of actual data returned from query for the x-axis nodes?
        scatterItemLabels: [],
        // what are the numeric values of actual data returned from query for the x-axis nodes?
        scatterItemValues: [],
        // what is the unduplicated set of field values of actual data returned from query for the x-axis nodes?
        uniqueItemLabels: [],
        // what is the unduplicated set of numeric values of actual data returned from query for the x-axis nodes?
        uniqueItemValues: [],
        // what axis labels do we need to have on the ticks to capture those values?
        axisTickLabels: [],
        // what axis tick values will we use to correspond to each tick label?
        axisTickValues: [],
        // what is the type of data being encoded on this axis?
        axisType: undefined,
        // If this is a time axis, we need a scaler
        axisScale: undefined,
        // If this is a time axis, we should also carry around the associated formatter
        axisScaleFormatter: undefined,
    };
    return newDict;
};

const getFgbgData = (uds, fgbg) => {
    const {background_start, foreground_end, data} = uds;

    let fg = [];
    let bg = [];

    const {foreground, background} = fgbg;

    switch (foreground) {
        case F: {
            fg = [...data].splice(0, foreground_end);
            break;
        }
        case F_NOT_B: {
            fg = [...data].splice(0, background_start);
            break;
        }
        case F_AND_B: {
            fg = [...data];
            break;
        }
        default: {
            console.warn('Invalid foreground case', foreground);
        }
    }

    switch (background) {
        case B: {
            bg = [...data].splice(background_start);
            break;
        }
        case B_NOT_F: {
            bg = [...data].splice(foreground_end);
            break;
        }
        case F_AND_B: {
            bg = [...data];
            break;
        }
        default: {
            console.warn('Invalid background case', background);
        }
    }

    return {
        background: bg,
        foreground: fg,
    };
};

const getFgbgFacetData = (uds, fgbg) => {
    const {background, foreground} = getFgbgData(uds, fgbg);

    return {
        heatmap: {
            ...uds,
            ...{
                data: background,
            },
        },
        scatterplot: {
            ...uds,
            ...{
                data: foreground,
            },
        },
    };
};

const getDataForTraces = (uds, fgbg) => {
    return fgbg
        ? getFgbgFacetData(uds, fgbg)
        : {
              heatmap: uds,
              scatterplot: uds,
          };
};

// ToDo: Make sure the hovertemplate shows count/sum/average
export const udsToHeatmap = (uds, config, fgbg) => {
    if (
        config.hasOwnProperty(X_AXIS) &&
        config.hasOwnProperty(Y_AXIS) &&
        config.hasOwnProperty(AGG_BY) &&
        config.hasOwnProperty(AGG_HOW)
    ) {
        // next steps, use the time range
        config[X_AXIS]['columnIdx'] = uds.columns.indexOf(
            config[X_AXIS].column
        );
        config[Y_AXIS]['columnIdx'] = uds.columns.indexOf(
            config[Y_AXIS].column
        );
        config.aggBy['columnIdx'] = undefined;

        const xData = createAxisDictionary();
        const yData = createAxisDictionary();

        const {heatmap, scatterplot} = getDataForTraces(uds, fgbg);

        // Handle if no data
        const heatmapTrace = processHeatmap(heatmap, config, xData, yData, uds);

        const scatterplotTrace = processScatterplot(
            scatterplot,
            config,
            xData,
            yData
        );

        const legendTitle = config[SCATTER_DOTS_COLOR]
            ? config[SCATTER_DOTS_COLOR].hasOwnProperty(GRANULARITY)
                ? config[SCATTER_DOTS_COLOR].field +
                  '-' +
                  config[SCATTER_DOTS_COLOR].granularity
                : config[SCATTER_DOTS_COLOR].field
            : '';

        const graphDict = {
            data:
                scatterplotTrace.length > 0
                    ? [heatmapTrace, ...scatterplotTrace]
                    : [heatmapTrace],
            layout: {
                font: {
                    size: 8,
                },
                margin: {l: 60, r: 30, b: 60, t: 30},
                xaxis: {
                    side: 'bottom',
                    ticktext: xData.axisTickLabels,
                    tickvals: xData.axisTickValues,
                    // TODO: have this adjust to the number of labels on the axis
                    tickangle: 40,
                    title:
                        config[X_AXIS][GRANULARITY] !== undefined
                            ? `${config[X_AXIS].column}-${config[X_AXIS].field}-${config[X_AXIS].granularity}`
                            : `${config[X_AXIS].column}-${config[X_AXIS].field}`,
                },
                yaxis: {
                    ticktext: yData.axisTickLabels,
                    tickvals: yData.axisTickValues,
                    tickangle: -70,
                    title:
                        config[Y_AXIS][GRANULARITY] !== undefined
                            ? `${config[Y_AXIS].column}-${config[Y_AXIS].field}-${config[Y_AXIS].granularity}`
                            : `${config[Y_AXIS].column}-${config[Y_AXIS].field}`,
                },
                showlegend: true,
                legend: {
                    tracegroupgap: 0, // Reduce spacing between legend groups
                    x: 1, // Adjust position as needed
                    y: 1.02, // Adjust position as needed
                    title: {
                        text: legendTitle,
                        font: {size: 8},
                    },
                },
            },
        };

        return graphDict;
    }

    console.log("In index.js but don't have the right properties in config");
    return {data: [], layout: {}};
};

export const propHasValue = (config, key) => {
    return config[key] && config[key].value;
};
