import {getValuesWithColor} from '..';
import {sortList, isDateStringValid} from '.';
import {
    AGG_BY,
    SCATTER_DOTS_COLOR,
    COMPARISON_FILTER,
    COMPARISON,
    COMPARISON_VALUE,
    X_AXIS,
    Y_AXIS,
    LABEL,
    VALUE,
} from '../../constants';
import {retrieveProperty} from '../../../utils';

/**
 * Determines if the target is greater than the compareTo value.
 * @param {number} target - The target value to compare.
 * @param {number} compareTo - The value to compare to.
 * @returns {boolean} - True if target is greater, else false.
 */
const greaterThan = (target, compareTo) => {
    return target > compareTo;
};

/**
 * Determines if the target is less than the compareTo value.
 * @param {number} target - The target value to compare.
 * @param {number} compareTo - The value to compare to.
 * @returns {boolean} - True if target is less, else false.
 */
const lessThan = (target, compareTo) => {
    return target < compareTo;
};

/**
 * Determines if the target is greater than or equal to the compareTo value.
 * @param {number} target - The target value to compare.
 * @param {number} compareTo - The value to compare to.
 * @returns {boolean} - True if target is greater or equal, else false.
 */
const greaterThanOrEqual = (target, compareTo) => {
    return target >= compareTo;
};

/**
 * Determines if the target is less than or equal to the compareTo value.
 * @param {number} target - The target value to compare.
 * @param {number} compareTo - The value to compare to.
 * @returns {boolean} - True if target is less or equal, else false.
 */
const lessThanOrEqual = (target, compareTo) => {
    return target <= compareTo;
};

/**
 * Determines if the target value falls within the range specified by compareTo.
 * @param {number} target - The target value to check.
 * @param {Array} compareTo - The array defining the range [min, max].
 * @returns {boolean} - True if target is within the range, else false.
 */
const between = (target, compareTo) => {
    let isBetween = false;
    if (compareTo[0] <= target && target <= compareTo[1]) {
        isBetween = true;
    }
    return isBetween;
};

/**
 * Determines if the target is equal to the compareTo value.
 * @param {any} target - The target value to compare.
 * @param {any} compareTo - The value to compare to.
 * @returns {boolean} - True if target equals compareTo, else false.
 */
const equalTo = (target, compareTo) => {
    return target === compareTo;
};

/**
 * Determines if the target is not equal to the compareTo value.
 * @param {any} target - The target value to compare.
 * @param {any} compareTo - The value to compare to.
 * @returns {boolean} - True if target does not equal compareTo, else false.
 */
const excludes = (target, compareTo) => {
    return target !== compareTo;
};

/**
 * Checks the condition specified by the conditionString against the fieldValue.
 * @param {Object} conditionString - Object containing the condition id.
 * @param {number|string} fieldValue - The field value to check.
 * @param {number|string|Array} fieldComparisonValue - The value to compare with.
 * @returns {boolean} - Result of applying the condition.
 */
const findCondition = (conditionString, fieldValue, fieldComparisonValue) => {
    switch (conditionString.id) {
        case '>':
            return greaterThan(fieldValue, fieldComparisonValue);
        case '<':
            return lessThan(fieldValue, fieldComparisonValue);
        case '>=':
            return greaterThanOrEqual(fieldValue, fieldComparisonValue);
        case '<=':
            return lessThanOrEqual(fieldValue, fieldComparisonValue);
        case 'between':
            return between(fieldValue, fieldComparisonValue);
        case 'equals':
        case '==':
            return equalTo(fieldValue, fieldComparisonValue);
        case 'excludes':
            return excludes(fieldValue, fieldComparisonValue);
        default:
            return false; // Handles any unspecified condition
    }
};

/**
 * Processes a single row of data to extract and format information based on axis type.
 * @param {Object} axisData - Contains axis information including scale and type.
 * @param {string} configName - The name of the config related to the axis (e.g., x or y).
 * @param {Object} row - A single row of the data.
 * @param {Object} uds - The entire dataset containing rows and columns.
 * @param {Object} config - Configuration settings.
 * @returns {Object} - An object containing formatted value and label.
 */
const processRow = (axisData, configName, row, uds, config) => {
    const label = retrieveProperty(uds, row, config[configName]);
    let pointInfoDictionary = undefined;
    // Determine processing based on the axis type
    switch (axisData.axisType) {
        case 'object': {
            // dates - label is string date
            // value is numeric representation per scale

            pointInfoDictionary = {
                [VALUE]: axisData.axisScale(new Date(label)),
                [LABEL]: axisData.axisScaleFormatter(label),
            };
            break;
        }
        case 'number': {
            // floats - label is string (convert)
            // value is the number rep at the location of the string
            const labelIdx = axisData.uniqueItemLabels.indexOf(
                label.toString()
            );

            if (labelIdx > -1) {
                pointInfoDictionary = {
                    [VALUE]: axisData.uniqueItemValues[labelIdx],
                    [LABEL]: label.toString(),
                };
            }

            break;
        }
        default: {
            // strings - label is string
            // value is the number rep at the location of the string
            const labelIdx = axisData.uniqueItemLabels.indexOf(label);

            if (labelIdx > -1) {
                pointInfoDictionary = {
                    [VALUE]: axisData.uniqueItemValues[labelIdx],
                    [LABEL]: label,
                };
            }
        }
    }

    if (pointInfoDictionary) {
        // Add the label and value to scatter plot data for the axis
        axisData.scatterItemLabels.push(pointInfoDictionary[LABEL]);
        axisData.scatterItemValues.push(pointInfoDictionary[VALUE]);
    }
};

// For each x, collect a list of associated Ys and their matching colors
/**
 * Groups objects in an array by specific keys and aggregates associated values into arrays.
 * @param {Array} myArray - The input array containing objects to be grouped.
 * @param {Array} myKeys - Array of keys to group by.
 * @returns {Array} - Array of grouped objects with values in arrays.
 */
const groupedRollup = (myArray, myKeys) => {
    return myArray.reduce((a, c) => {
        // Find an existing object in the accumulator that matches all the keys
        const foundObject = a.find((e) => myKeys.every((f) => e[f] === c[f]));
        if (foundObject) {
            // If found, push non-key values to corresponding arrays
            for (const key in foundObject) {
                if (!myKeys.includes(key)) {
                    foundObject[key].push(c[key]);
                }
            }
        } else {
            // If not found, create a new object with key values and arrays for others
            const copiedObject = Object.assign({}, c);
            for (const key in copiedObject) {
                if (!myKeys.includes(key)) {
                    copiedObject[key] = [copiedObject[key]];
                }
            }
            a.push(copiedObject);
        }
        return a;
    }, []);
};

// for each X, count how many of a specific Y are seen
/**
 * Counts consecutive occurrences of each item in a list.
 * @param {Array} list - The list of items to count.
 * @returns {Object} - An object mapping items to their counts.
 */
const countConsecutiveItems = (list) => {
    const finalDict = {};

    let currentItem = null;
    let currentCount = 0;

    for (const item of list) {
        if (item === currentItem) {
            currentCount++;
        } else {
            if (currentItem !== null) {
                if (!finalDict[currentItem]) {
                    finalDict[currentItem] = [];
                }
                finalDict[currentItem] = currentCount;
            }
            currentItem = item;
            currentCount = 1;
        }
    }

    // Add the last item occurrences to the count dictionary
    if (currentItem !== null) {
        if (!finalDict[currentItem]) {
            finalDict[currentItem] = [];
        }
        finalDict[currentItem] = currentCount;
    }

    return finalDict;
};

/**
 * Counts total occurrences of each item in a list, regardless of consecutiveness.
 * @param {Array} list - The list of items to count.
 * @returns {Object} - An object mapping items to their total counts.
 */
const countTotalItems = (list) => {
    const itemCounts = {};
    for (const item of list) {
        if (itemCounts[item]) {
            itemCounts[item]++;
        } else {
            itemCounts[item] = 1;
        }
    }
    return itemCounts;
};

/**
 * Recursively traverses an object to gather all values corresponding to a specific key.
 * @param {string} key - The key to search for.
 * @param {Object} obj - The object to traverse.
 * @param {Array} values - Array that gathers values found.
 */
const traverse = (key, obj, values) => {
    for (let k in obj) {
        if (k === key) {
            values.push(obj[k]);
        } else if (typeof obj[k] === 'object' && obj[k] !== null) {
            traverse(key, obj[k], values);
        }
    }
};

// This is a function to flatten into one list
/**
 * Retrieves all values associated with a specific key from a nested object structure.
 * @param {Object} obj - The object to search through.
 * @param {string} key - The key to search for.
 * @returns {Array} - An array of all values associated with the key.
 */
const getAllValuesForKey = (obj, key) => {
    let values = [];

    traverse(key, obj, values);
    return values;
};

/**
 * Determines if the provided axis data is an object and the labels are likely dates.
 * @param {Object|Array} data - Axis data to check.
 * @returns {boolean} - True if data is an object with valid date strings, false otherwise.
 */
const isAxisObjectAndLikelyDates = (data) =>
    typeof data === 'object' &&
    !Array.isArray(data) &&
    isDateStringValid(data.axisTickLabels.at(-1));

// Compute maximum grid size based on tick distance if the axis is likely dates
const getMaxGridSide = (axisData, isDateAxis) => {
    let tickDistance;

    if (axisData.axisTickValues.length > 1) {
        if (isDateAxis) {
            const minDist = Math.min(...axisData.axisTickValues);
            const calcDist = Math.max(0.1, minDist);
            tickDistance = calcDist / 2;
        } else {
            tickDistance =
                (axisData.axisTickValues[1] - axisData.axisTickValues[0]) / 2;
        }
    } else if (axisData.axisTickValues.length == 1) {
        tickDistance = Math.max(0.5, axisData.axisTickValues[0] / 2);
    } else {
        tickDistance = 0.01;
    }

    return tickDistance; // Set max grid size to half the distance
};

/**
 * Calculates the grid position multiplier for coordinate adjustment.
 * @param {number} index - Index of the item within the grid position.
 * @param {number} sideLength - Computed side length of the square grid.
 * @param {number} maxGridSide - Maximum grid side value.
 * @param {boolean} isObject - Whether the axis data is an object with dates.
 * @returns {number} - Multiplier for the grid position.
 */
const getGridMultipliers = (index, sideLength, maxGridSide, isObject) => {
    // Handle divide-by-zero scenario
    if (sideLength === 0) {
        console.warn(
            'sideLength is zero. Returning default multiplier value of 0.'
        );
        return 0; // Default value when sideLength is zero
    }

    return (
        (index / sideLength - (isObject ? -0.25 : maxGridSide)) * maxGridSide
    );
};

/**
 * Finds the index of the nth occurrence of a value in a list.
 * @param {Array} list - The list to search through.
 * @param {*} value - The value to find.
 * @param {number} n - The occurrence number (1-based index).
 * @returns {number} - The index of the nth occurrence, or -1 if it does not exist.
 */
const indexOfNthOccurrence = (list, value, n) => {
    let occurrenceCount = 0;

    for (let index = 0; index < list.length; index++) {
        if (list[index] === value) {
            occurrenceCount++;
            if (occurrenceCount === n) {
                return index;
            }
        }
    }

    // If nth occurrence does not exist, return -1
    return -1;
};

/**
 * Creates grid points for a block of coordinates.
 * @param {Object} coord - The coordinate data.
 * @param {string} yCoord - Y-coordinate value.
 * @param {number} numPoints - Number of points to generate.
 * @param {Object} context - Additional context for grid creation.
 * @returns {Array} - Array of grid points.
 */
const createGridPoints = (coord, yCoord, numPoints, context) => {
    const {
        colorList,
        comparisonList,
        xLabel,
        yLabel,
        sideLength,
        maxGridSideX,
        maxGridSideY,
        isXObject,
        isYObject,
    } = context;
    const points = [];
    // let counter = 0;

    for (let i = 0; i < numPoints; i++) {
        const colorIndex = indexOfNthOccurrence(coord.y, Number(yCoord), i + 1);
        const colorLabel = colorList[colorIndex];
        const comparisonValue = comparisonList[i];
        const row = Math.floor(i / sideLength);
        const col = i % sideLength;

        const xMultiplier = getGridMultipliers(
            col,
            sideLength,
            maxGridSideX,
            isXObject
        );
        const yMultiplier = getGridMultipliers(
            row,
            sideLength,
            maxGridSideY,
            isYObject
        );

        points.push([
            coord.x + xMultiplier,
            Number(yCoord) + yMultiplier,
            xLabel,
            yLabel,
            colorLabel,
            // coord.color,
            comparisonValue,
            coord.x,
            Number(yCoord),
        ]);
    }

    return points;
};

/**
 * Processes grouped coordinates into grid points.
 * @param {Object} coord - The coordinate data.
 * @param {Object|Array} xData - X-axis data.
 * @param {Object|Array} yData - Y-axis data.
 * @param {boolean} isXObject - Indicates if xData is an object with dates.
 * @param {boolean} isYObject - Indicates if yData is an object with dates.
 * @returns {Array} - Array of processed grid points.
 */
const processGroupedCoordinates = (
    coord,
    xData,
    yData,
    maxGridSideX,
    maxGridSideY,
    isXObject,
    isYObject
) => {
    const countDict = countTotalItems(coord.y);
    const colorList = getAllValuesForKey(coord, 'color').flat();
    const comparisonList = getAllValuesForKey(coord, 'comparison').flat();

    const gridPoints = [];

    for (const [yCoord, numPoints] of Object.entries(countDict)) {
        const yCoordIdx = yData.axisTickValues.indexOf(Number(yCoord));
        const xCoordIdx = xData.axisTickValues.indexOf(coord.x);
        const xLabel = xData.axisTickLabels[xCoordIdx];
        const yLabel = yData.axisTickLabels[yCoordIdx];
        const sideLength = Math.ceil(Math.sqrt(numPoints));

        gridPoints.push(
            ...createGridPoints(coord, yCoord, numPoints, {
                colorList, //1
                comparisonList,
                xLabel, //3
                yLabel,
                sideLength, //5
                maxGridSideX,
                maxGridSideY, //7
                isXObject,
                isYObject, //9
            })
        );
    }

    return gridPoints;
};

/**
 * Calculates grid coordinates for plotting points on a 2D grid.
 * @param {Array} coords - Array containing coordinate data with x, y, and color attributes.
 * @param {Object|Array} xData - Information about the x axis, which can be an object or array.
 * @param {Object|Array} yData - Information about the y axis, which can be an object or array.
 * @returns {Array} - List of adjusted coordinates for plotting on the grid.
 */
const calculateGridCoordinates = (coords, xData, yData) => {
    const isXObject = isAxisObjectAndLikelyDates(xData);
    const isYObject = isAxisObjectAndLikelyDates(yData);
    const maxGridSideX = getMaxGridSide(xData, isXObject);
    const maxGridSideY = getMaxGridSide(yData, isYObject);

    // Sort coordinates by 'color' attribute
    coords.sort((a, b) => a.color - b.color);

    // Process each coordinate group
    const relocatedScatterplotArray = groupedRollup(coords, ['x']).flatMap(
        (coord) =>
            processGroupedCoordinates(
                coord,
                xData,
                yData,
                maxGridSideX,
                maxGridSideY,
                isXObject,
                isYObject
            )
    );

    return relocatedScatterplotArray;
};

/**
 * Processes and filters data based on input configuration, preparing it for scatter plot construction.
 * @param {Object} newData - Combined structure of data to be processed.
 * @param {Object} config - Configuration object with processing specifications.
 * @param {Object} xData - X axis data including scale and labels.
 * @param {Object} yData - Y axis data including scale and labels.
 * @returns {Array} - Array of coordinates ready to plot in a scatterplot with associated colors.
 */
const processFilteredData = (newData, config, xData, yData) => {
    // Extract color data from each row based on scatter plot color configuration
    const allColor = newData.data.map((row) =>
        retrieveProperty(newData, row, config[SCATTER_DOTS_COLOR])
    );
    // Extract comparison data from each row based on aggregation configuration
    const allComparison = newData.data.map((row) =>
        retrieveProperty(newData, row, config[AGG_BY])
    );
    // Construct coordinate objects for each row combining extracted properties
    const coords = [];

    allColor.forEach((color, i) => {
        if (
            ![xData.scatterItemValues[i], yData.scatterItemValues[i]].includes(
                undefined
            )
        ) {
            coords.push({
                x: xData.scatterItemValues[i],
                y: yData.scatterItemValues[i],
                color: color,
                comparison: allComparison[i],
            });
        }
    });
    // Obtain color mapping from a utility function
    const {valueColorMap} = getValuesWithColor(
        newData,
        config[SCATTER_DOTS_COLOR],
        {withGranularity: true}
    );

    const coordinatesList = calculateGridCoordinates(coords, xData, yData);

    // Append the color code to each shifted coordinate
    coordinatesList.forEach((coordinate) => {
        coordinate.push(valueColorMap[coordinate[4]]);
    });

    // Now we should be able to slice each of these to make a scatter trace
    return coordinatesList;
};

/**
 * Processes dataset into a series of traces for rendering a scatterplot.
 * @param {Object} uds - Original dataset containing columns and data.
 * @param {Object} config - Configuration object for the plot.
 * @param {Object} xData - Information about the x axis, including labels and values.
 * @param {Object} yData - Information about the y axis, including labels and values.
 * @returns {Array} traces - Series of traces with coordinates, ready to render.
 */
export const processScatterplot = (uds, config, xData, yData) => {
    // vars mostly used for scatterplot but needed for preview
    const newData = [];
    const traces = [];
    // Validate configuration to ensure required properties are set
    if (
        config.hasOwnProperty(SCATTER_DOTS_COLOR) &&
        config.hasOwnProperty(COMPARISON_FILTER) &&
        config.hasOwnProperty(COMPARISON) &&
        config.hasOwnProperty(COMPARISON_VALUE)
    ) {
        // Update configuration with appropriate column indices from the dataset
        config[COMPARISON_FILTER]['columnIdx'] = uds.columns.indexOf(
            config[COMPARISON_FILTER].column
        );
        config[SCATTER_DOTS_COLOR]['columnIdx'] = uds.columns.indexOf(
            config[SCATTER_DOTS_COLOR].column
        );
        // Iterate over each row in the dataset
        uds.data.forEach((row) => {
            const compValue = retrieveProperty(
                uds,
                row,
                config[COMPARISON_FILTER]
            );

            const conditionMet = findCondition(
                config.comparison,
                compValue,
                config.comparisonValue.value
            );

            if (conditionMet) {
                newData.push(row); // Add to newData if condition is met
                // Process x and y axis values for the row
                processRow(xData, X_AXIS, row, uds, config);
                processRow(yData, Y_AXIS, row, uds, config);

                // color - grab this row's value
                retrieveProperty(uds, row, config[SCATTER_DOTS_COLOR]);
            }
        });
        // Prepare a new data structure containing filtered data
        const newUDS = {
            columns: uds.columns,
            data: newData,
            nodes: uds.nodes,
        };
        // Process the filtered data to get coordinates for plotting
        const scatterplot2dArray = processFilteredData(
            newUDS,
            config,
            xData,
            yData
        );
        // Extract unique set of color values from processed data
        const colorSet = new Set(scatterplot2dArray.map((row) => row[4]));
        const colorList = Array.from(colorSet);
        // Sort colors for consistency in presentation
        sortList(colorList);
        // Construct individual traces for each color category
        colorList.forEach((colorCategory) => {
            const filteredData = scatterplot2dArray.filter(
                (row) => row[4] === colorCategory
            );

            // We should build the scatterplot hover info out here, once everything has been moved all over the place
            // go through the scatterplot 2d array - use col 2 for x-axis label and col3 for y-axis label
            // grab col 4 for color label
            // and then use indices to find the original coordinates.... can we just store those original coordinates on the end?
            // And use them to pull the Z-value from the heatmap z-values dictionary
            // Last thing we need is what we filtered on...
            const scatterHoverInfo = [];

            filteredData.map((coordsListRow) => {
                scatterHoverInfo.push([
                    config[X_AXIS].field,
                    coordsListRow[2],
                    config[Y_AXIS].field,
                    coordsListRow[3],
                    config[AGG_BY].field,
                    coordsListRow[5],
                    config[SCATTER_DOTS_COLOR].field,
                    coordsListRow[4],
                ]);
            });
            // Define a new trace object for the current color category
            const tempTrace = {
                type: 'scatterplot',
                x: filteredData.map((row) => row[0]),
                y: filteredData.map((row) => row[1]),
                name: colorCategory,
                legendgroup: '1',
                mode: 'markers',
                marker: {
                    size: 7,
                    color: filteredData.map((row) => row[8]),
                    autocolorscale: false,
                    opacity: 0.85, // Adjust this value for desired opacity
                },
                hoverlabel: {namelength: 0}, // hide trace name
                customdata: scatterHoverInfo,
                hovertemplate:
                    '%{customdata[0]}: %{customdata[1]}<br>%{customdata[2]}: %{customdata[3]}<br>%{customdata[4]}: %{customdata[5]}<br>%{customdata[6]}: %{customdata[7]}<br><extra></extra>',
            };

            traces.push(tempTrace);
        });
    }

    return traces;
};
