export {BaselineVisualization} from './BaselineVisualization.react';
import {format} from 'date-fns';
import {
    B_NOT_F,
    FOREGROUND_BACKGROUND,
} from '../../ForegroundVsBackground/constants';
import {
    COLOR,
    LINE_COLOR,
    LINE,
    LINES,
    SCATTER,
    DEFAULT_DATE_FORMAT,
} from '../../constants';

const COLORS = [
    'skyblue',
    'navajowhite',
    'olivedrab',
    'green',
    'darkseagreen',
    'purple',
    'orange',
    'lightseagreen',
    'blue',
    'slateblue',
    'pink',
    'dodgerblue',
    'plum',
    'slategrey',
    'lime',
    'purple',
    'orchid',
    'red',
    'gold',
];

const HEIGHT_INCREMENT = 10;
const WIDTH_INCREMENT = 60;

const buildLayoutDict = (yAxisCats, config, timeVals, size) => {
    const tickInfo = Array.from(
        {length: yAxisCats.length + 1},
        (_, i) => i + 1
    );
    const tickArr = [];
    if (typeof tickInfo[0] === 'string') {
        tickInfo.forEach(function (val) {
            tickArr.push(val.toString());
        });
    } else {
        tickInfo.forEach(function (val) {
            tickArr.push(val);
        });
        tickInfo.sort(function (a, b) {
            return a - b;
        });
    }

    const height =
        (size && size.height) ||
        Math.max(500, (yAxisCats.length + 1) * HEIGHT_INCREMENT);
    const width =
        (size && size.width) ||
        Math.max(
            500,
            ((Math.max(...timeVals) - Math.min(...timeVals)) /
                (1000 * 60 * 60 * 24)) *
                WIDTH_INCREMENT
        );
    const layoutDict = {
        margin: {l: 100, r: 10, b: 30, t: 10},
        width: width,
        height: height,
        barmode: 'stack',
        xaxis: {
            title: config.startTime.itemId,
            type: 'date',
            autorange: false,
            range: [
                new Date(Math.min(...timeVals)),
                new Date(Math.max(...timeVals)),
            ],
            tickfont: {
                color: 'black',
            },
        },
        yaxis: {
            title: config.yAxis.itemVal,
            ticktext: typeof yAxisCats[0] === 'string' ? yAxisCats : undefined,
            tickvals: typeof yAxisCats[0] === 'string' ? tickArr : yAxisCats,
            type: typeof tickInfo[0] === 'string' ? 'category' : 'linear',
            tickfont: {
                color: 'black',
            },
            autorange: false,
            range:
                typeof yAxisCats[0] === 'string'
                    ? [0, tickArr.pop()]
                    : [Math.min(...yAxisCats), Math.max(...yAxisCats)],
        },
        legend: {
            title: {
                text: config.hasOwnProperty(LINE_COLOR)
                    ? config.lineColor.field
                    : config.yAxis.itemId,
            },
        },
        font: {
            size: 8,
        },
    };
    return layoutDict;
};

// If the start and end dates are the same, adjust the end time by minWidth
const handleZeroTimeDiff = (endTimeString, minWidthInMins, preview) => {
    // Convert input time to Date object
    const dateObj = new Date(endTimeString);
    const upperLimit = 225;

    if (preview && minWidthInMins < upperLimit) {
        const scaleFactor = 3.65; // Original tripling factor
        const threshold = upperLimit;
        const scale = (threshold - minWidthInMins) / threshold; // Scales the increase down to 0 as x approaches 90

        minWidthInMins =
            minWidthInMins + minWidthInMins * (scaleFactor - 1) * scale;
    }
    // Add time
    const additionalTime = Math.max(minWidthInMins, 60);
    dateObj.setMinutes(dateObj.getMinutes() + additionalTime);

    // Return in desired string format using date-fns
    const newTimeString = format(dateObj, DEFAULT_DATE_FORMAT);

    return newTimeString;
};

const isSecondTimeEarlierOrEqual = (xVals) => {
    if (xVals.length === 2) {
        const time1 = xVals[0];
        const time2 = xVals[1];

        // Convert the time strings to Date objects
        const date1 = new Date(time1.replace(' ', 'T'));
        const date2 = new Date(time2.replace(' ', 'T'));

        // Return true if the second time is equal to or earlier than the first time
        return date2 < date1;
    } else if (xVals.length !== 0) {
        console.warn(
            'The length of xVals should be 2 but is not. Please check the data. '
        );
    }
    return false;
};

const buildTrace = (
    uds,
    row,
    config,
    timeVals,
    yAxisCats,
    colorCats,
    preview,
    fgbg
) => {
    const trace = {
        x: [],
        y: [],
        type: SCATTER,
        opacity: fgbg?.opacity ? 1 : 0.65,
        line: {color: undefined, width: 20},
        mode: LINES,
        showlegend: true,
        name: undefined,
    };

    row.forEach((column, rowPosition) => {
        const columnName = uds.columns[rowPosition];
        const nodeIndex = column;
        const node = uds.nodes[nodeIndex];

        // search node for startTime
        if (
            (config.startTime.field in node) &
            (config.startTime.field !== undefined)
        ) {
            trace.x.push(node[config.startTime.field]);
            timeVals.push(new Date(node[config.startTime.field]));
        }
        // search for end time
        if (config.endTime.field in node) {
            let endTimeField = node[config.endTime.field];
            if (preview) {
                const timeDiff =
                    new Date(endTimeField) -
                    new Date(node[config.startTime.field]);
                const minWidth = timeDiff / (1000 * 60);
                endTimeField = handleZeroTimeDiff(
                    endTimeField,
                    minWidth,
                    preview
                );
                endTimeField = format(endTimeField, DEFAULT_DATE_FORMAT);
            }
            trace.x.push(endTimeField);
            timeVals.push(new Date(endTimeField));
        }
        // check if start time preceeds end time and if so, throw a console log warning
        if (isSecondTimeEarlierOrEqual(trace.x)) {
            console.warn(
                'Time values selected will create negative width traces: be sure they are in the right order'
            );
        }

        // we need to pull color and y-axis value apart I think
        if (
            // is this l1?
            columnName === config.yAxis.column &&
            // does it have 'name'?
            node.hasOwnProperty(config.yAxis.field)
        ) {
            // not yet checking if it is the category list
            // if yes, what is the name of the location?
            const propVal = node[config.yAxis.field];
            // look in our list of locations to see if we've already come across it
            // this specific check is what is not working
            if (yAxisCats.indexOf(propVal) === -1) {
                yAxisCats.push(propVal);
            } else if (!config.hasOwnProperty(LINE_COLOR)) {
                trace.showlegend = false;
            }
            if (!config.hasOwnProperty(LINE_COLOR)) {
                config[LINE_COLOR] = config.yAxis;
            }
            const y_type = typeof propVal;
            if (y_type === 'string') {
                // want to start categories at 1, not 0
                const axisIndex = yAxisCats.indexOf(propVal);
                // tell it to reside at the same index on the y-axis
                trace.y = [axisIndex + 1, axisIndex + 1];
            } else {
                trace.y = [propVal, propVal];
            }
        }
        if (config.hasOwnProperty(LINE_COLOR)) {
            if (
                // is this l1?
                columnName === config.lineColor.column &&
                // does it have 'name'?
                node.hasOwnProperty(config.lineColor.field)
            ) {
                // not yet checking if it is the category list
                // if yes, what is the name of the location?
                const propVal = node[config.lineColor.field];

                if (colorCats.indexOf(propVal) === -1) {
                    colorCats.push(propVal);
                } else {
                    trace.showlegend = false;
                }
                const colorIndex = colorCats.indexOf(propVal);

                if (fgbg?.grayscale) {
                    // assign this trace that index in the colors list
                    trace[LINE][COLOR] =
                        node[FOREGROUND_BACKGROUND] === B_NOT_F
                            ? '#cccccc'
                            : COLORS[colorIndex];

                    if (node[FOREGROUND_BACKGROUND] !== B_NOT_F) {
                        trace.opacity = 1;
                    }
                }
                trace.name = propVal;

                if (fgbg?.opacity && node[FOREGROUND_BACKGROUND] === B_NOT_F) {
                    trace.opacity = 0.15;
                }
            }
        }
    });

    const traceDict = {
        trace,
        timeVals,
        yAxisCats,
        colorCats,
    };
    return traceDict;
};

const getLineWidth = (cats_len, size) => {
    const inputMin = 3;
    const inputMax = 35;

    if (cats_len < inputMin || cats_len > inputMax) {
        console.warn('Unusual number of categories');
    }

    const lineWidth = Math.min((size.height / (cats_len + 1)) * 0.8, 30);
    return lineWidth;
};

const customParabolicFunction = (x) => {
    const y = 15000 / (1 + x * 2) / 0.01;
    if (y > 50) {
        return 90;
    }
    return 30;
};

export const udsToTimeline = (uds, config, size, preview, fgbg) => {
    const graphDict = {
        data: [{}],
        layout: {
            margin: {l: 0, r: 0, b: 0, t: 0},
            width: 404,
            height: 404,
            xaxis: {type: 'date', autorange: true},
        },
    };
    if (uds && uds.data && uds.nodes) {
        if (
            config.hasOwnProperty('yAxis') &
            config.hasOwnProperty('endTime') &
            config.hasOwnProperty('startTime')
        ) {
            const graphData = [];
            let yAxisCats = [];
            let timeVals = [];
            const colorCats = [];
            uds.data.forEach((row) => {
                const traceDict = buildTrace(
                    uds,
                    row,
                    config,
                    timeVals,
                    yAxisCats,
                    colorCats,
                    preview,
                    fgbg
                );
                const trace = traceDict.trace;
                yAxisCats = traceDict.yAxisCats;
                timeVals = traceDict.timeVals;
                graphData.push(trace);
            });

            const cats_len = yAxisCats.length + 1;

            // check if start and end time are the same, and if so, handle it
            if (
                graphData.length > 0 &&
                graphData[0]['x'][0] === graphData[0]['x'][1]
            ) {
                // Find the minimum and maximum dates in the list
                const minDate = new Date(Math.min(...timeVals));
                const maxDate = new Date(Math.max(...timeVals));

                // Calculate the difference in milliseconds
                const differenceInMilliseconds = maxDate - minDate;

                // Convert milliseconds to seconds
                const differenceInMinutes =
                    differenceInMilliseconds / (1000 * 60);
                const minWidthInMins =
                    customParabolicFunction(differenceInMinutes);

                graphData.forEach((trace) => {
                    trace['x'][1] = handleZeroTimeDiff(
                        trace['x'][1],
                        minWidthInMins,
                        preview
                    );
                });
            }

            // now we know how many categories we will have, so set width (decides line height) here
            graphData.forEach((item) => {
                item.line.width = getLineWidth(cats_len, size);
            });

            graphDict['data'] = graphData;
            graphDict['layout'] = buildLayoutDict(
                yAxisCats,
                config,
                timeVals,
                size
            );
        }
    }
    return graphDict;
};
