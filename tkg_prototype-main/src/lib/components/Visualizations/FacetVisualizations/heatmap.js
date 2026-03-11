import * as d3 from 'd3';
import {scaleTime} from 'd3-scale';
import {sortList} from '.';
import {
    AGG_BY,
    AGG_HOW,
    X_AXIS,
    Y_AXIS,
    SUM,
    AVERAGE,
    COUNT,
    LIGHT_GREY,
    DARK_GREY,
    GRANULARITY,
    UNDEFINED,
} from '../../constants';
import {retrieveProperty, mostCommonTypeInArray} from '../../../utils';

/**
 * Adds labels for a specified axis based on the configuration and data row.
 * @param {string} axis - The axis for which labels are added ('x' or 'y').
 * @param {Object} row - The current row from the dataset.
 * @param {Object} uds - Underlying dataset structure.
 * @param {Object} config - Configuration settings.
 * @param {Array} labelsList - The list where labels are stored.
 */
const addAxisLabels = (axis, row, uds, config, labelsList) => {
    // get each node and look at the property chosen for the axis in the cofig
    if (config[axis] && config[axis].columnIdx > -1) {
        const value = retrieveProperty(uds, row, config[axis]);
        labelsList.push(value);
    }
};

/**
 * Prepares the axis data by extracting unique labels and determining the axis type.
 * @param {Array} labels - The labels extracted from the dataset.
 * @param {Object} axisData - Object where axis data will be stored.
 */
const prepAxisData = (labels, axisData) => {
    // Extract unique labels
    const axisLabels = [...new Set(labels)];
    const axisLabelsList = Array.from(axisLabels);
    axisData.uniqueItemLabels = axisLabelsList;
    // If there are items in the array of labels, find the most common type
    axisData.axisType = axisLabelsList.length
        ? mostCommonTypeInArray(axisLabelsList)
        : undefined;
};

/**
 * Generates a list of equally spaced numbers over a specified range.
 * @param {number} start - The start value.
 * @param {number} end - The end value.
 * @param {number} step - The interval between values.
 * @returns {Array} - The array of generated numbers.
 */
const linspace = (start, end, step) => {
    const result = [];
    for (let i = 0; i < end; i++) {
        result.push(start + i * step);
    }
    return result;
};

// process the axis arrays
// should they be times, categories or numbers
// make sure they are sorted, etc.
/**
 * Processes labels for axis and determines the appropriate scaling and representation.
 * @param {Object} axisData - Contains labels and values associated with an axis.
 */
const processArrayLabelList = (axisData) => {
    // first we need to sort the List
    axisData.uniqueItemLabels = sortList(axisData.uniqueItemLabels);
    switch (axisData.axisType) {
        case 'object': // Handle date or object type
            // step 1: handle found data
            // We have encountered a date axis
            // we have the unique values for it and they are sorted
            // we need to convert the dates to numbers
            // We need to drop anything that is not an object here
            // Filter labels to include only valid date objects
            axisData.uniqueItemLabels = axisData.uniqueItemLabels.filter(
                (item, index, self) => {
                    // Check if the item is an object and not an array
                    if (typeof item === 'object' && !Array.isArray(item)) {
                        // Stringify the object
                        const stringifiedItem = JSON.stringify(item);

                        // Use the `self.findIndex` method to determine if this is the first occurrence of the stringified object
                        return (
                            self.findIndex(
                                (obj) => JSON.stringify(obj) === stringifiedItem
                            ) === index
                        );
                    }

                    return false; // Exclude non-object or array items
                }
            );
            // Create a scale for dates using d3 time scales
            axisData.axisScale = scaleTime()
                .domain([
                    new Date(axisData.uniqueItemLabels[0]),
                    new Date(axisData.uniqueItemLabels.at(-1)),
                ])
                .range([0, axisData.uniqueItemLabels.length]);

            // Map labels to scaled numeric values
            axisData.uniqueItemLabels.map((label) =>
                axisData.uniqueItemValues.push(
                    axisData.axisScale(new Date(label))
                )
            );
            // step 2: Set up formatted tick labels for the axis for
            // the found data correctly for both a heatmap and a scatterplot
            axisData.axisScaleFormatter = d3.timeFormat('%b %d %H:%M');
            axisData.axisTickLabels = axisData.uniqueItemLabels.map((label) =>
                axisData.axisScaleFormatter(label)
            );
            // to keep it simple for now, we will just use the found data as the axis data
            // Assign tick values for the axis, derived from unique item values
            axisData.axisTickValues = axisData.uniqueItemValues;
            // Exploratory: can we create a separate set of labels and ticks for the axis?
            // Leave this code in for use later when trying to make this stretch goal
            // const timeSpread = d3.timeDays(
            //     new Date(axisData.uniqueItemLabels[0]),
            //     new Date(axisData.uniqueItemLabels.at(-1))
            // );
            // axisData.axisTickLabels = timeSpread;
            // axisData.axisTickLabels.map((label) =>
            //     axisData.axisTickValues.push(
            //         axisData.axisScale(new Date(label))
            //     )
            // );
            // end of area where I need to keep commented code
            break;
        default: // Handle string or number types
            // it must be either a string or number to get here
            // so we need to keep the itemLabels as string if string
            // or convert to string if numbers (which should be sorted)
            // and then assign a numeric value to each
            if (axisData.axisType === 'number') {
                // step 1: handle found data
                // Convert numerical labels to strings and generate corresponding numeric values
                axisData.uniqueItemLabels = axisData.uniqueItemLabels.map(
                    (item) => String(item)
                );
                // and then assign each string a new numeric representative
                axisData.uniqueItemValues = linspace(
                    0,
                    axisData.uniqueItemLabels.length,
                    1
                );
            } else if (axisData.axisType === 'string') {
                // step 1: handle found data
                // Assign matching numeric values for each unique string label
                axisData.uniqueItemValues = linspace(
                    0,
                    axisData.uniqueItemLabels.length,
                    1
                );
            }
            // step 2: set up axis to make sure it will cover
            // the found data correctly for both a heatmap and a scatterplot
            // treat as strings whether float or string
            // Assign tick labels and values based on processed labels and values
            axisData.axisTickLabels = axisData.uniqueItemLabels;
            axisData.axisTickLabels = sortList(axisData.axisTickLabels);
            axisData.axisTickValues = axisData.uniqueItemValues;
            axisData.axisTickValues = sortList(axisData.axisTickValues);
            break;
    }
    // return axisData;
};

/**
 * Retrieves the numeric representation of a field label using axis data.
 * @param {Object} axisData - Axis data containing unique labels and values.
 * @param {string} configName - The configuration name related to the axis.
 * @param {Object} uds - Underlying dataset structure.
 * @param {Object} row - The current row from the dataset.
 * @param {Object} config - Configuration settings.
 * @returns {number} - Numeric representation of the field label.
 */
const getFieldNumericRepresentation = (
    axisData,
    configName,
    uds,
    row,
    config
) => {
    // first, for this row, what is the value?
    // Retrieve the field label for the specified row and config
    const label = retrieveProperty(uds, row, config[configName]);
    // next, where does that value sit in uniqueLabels?
    if (label !== undefined) {
        let localVal;
        const labelIdx =
            axisData.uniqueItemLabels.indexOf(String(label)) !== -1
                ? axisData.uniqueItemLabels.indexOf(String(label))
                : axisData.axisTickLabels.indexOf(
                      axisData.axisScaleFormatter(label)
                  );
        if (labelIdx !== undefined) {
            // using that index, find the uniqueValues representation
            localVal = axisData.uniqueItemValues[labelIdx];
        }
        return localVal;
    }

    return undefined;
};

/**
 * Constructs a cross-tabulation (cross-tab) matrix to facilitate aggregation.
 * @param {Object} uds - The dataset containing all data rows.
 * @param {Object} xData - Data associated with the x-axis.
 * @param {Object} yData - Data associated with the y-axis.
 * @param {Object} config - Configuration object with settings for processing.
 * @returns {Object} - A nested dictionary representing the cross-tab matrix.
 */
const buildCrossTab = (uds, xData, yData, config) => {
    // If data is int, float or string, can use the uniqueLabels
    // If data is dates, we want to use unique values
    // So what if we simplify and always use uniqueValues?
    const crossTab = {};
    uds.data.forEach((row) => {
        // Check across an entire row to see if a node with a date exists
        const yCoordinate = getFieldNumericRepresentation(
            yData,
            Y_AXIS,
            uds,
            row,
            config
        );
        const xCoordinate = getFieldNumericRepresentation(
            xData,
            X_AXIS,
            uds,
            row,
            config
        );

        // Initialize nested structure for storing values, if required
        if (!crossTab[yCoordinate]) {
            crossTab[yCoordinate] = {};
        }

        if (!crossTab[yCoordinate][xCoordinate]) {
            crossTab[yCoordinate][xCoordinate] = [];
        }

        // check if val is unspecified or not numeric
        // if so, just add a one (A count)
        // Initialize nested structure for storing values, if required
        let valFlag = false;
        let valLabel = undefined;
        if (config.aggBy.column !== undefined) {
            valFlag = true;
            config.aggBy.columnIdx = uds.columns.indexOf(config.aggBy.column);
            // Get the field of the aggregate-by node in this row
            valLabel = retrieveProperty(uds, row, config.aggBy);
            if (typeof valLabel !== 'number' || isNaN(valLabel)) {
                valFlag = false;
            }
        }
        // Populate cross-tab matrix based on aggregation flag and data
        if (!valFlag) {
            crossTab[yCoordinate][xCoordinate].push(1); // Add default count
        }
        // if not, add that instance to the list (Will do math later)
        else {
            crossTab[yCoordinate][xCoordinate].push(valLabel); // Add specified value
        }
    });

    return crossTab;
};

// We need the leafs of the dictionary, in order, to have Z values
/**
 * Extracts leaf values from a nested dictionary, creating a 2D array.
 * @param {Object} nestedDict - The nested dictionary containing data.
 * @returns {Array} - A 2D array of leaf values from the dictionary.
 */
const getLeafValues = (nestedDict) => {
    // 1. Initialize an empty array to store the 2D array result
    const resultArray = [];

    const sortedOuterKeys = sortList(Object.keys(nestedDict));

    // 2. Iterate over each top-level key in the nested dictionary
    sortedOuterKeys.forEach((outerKey) => {
        // 3. Initialize an array to hold the values for the current outerKey
        const rowValues = [];
        // Get the inner dictionary corresponding to the current outerKey
        const innerDict = nestedDict[outerKey];
        let sortedInnerKeys = sortList(Object.keys(innerDict));

        // 4. Iterate over each key in the inner dictionary to collect its values
        sortedInnerKeys.forEach((innerKey) => {
            // Push the value to the rowValues array
            rowValues.push(innerDict[innerKey]);
        });

        // 5. Push the collected rowValues to the resultArray
        resultArray.push(rowValues);
    });

    // 6. Return the fully constructed 2D array
    return resultArray;
};

// resort the object
const sortNestedDictsByValues = (mainDict) => {
    // Iterate over each top-level key in the dictionary
    Object.keys(mainDict).forEach((key) => {
        // Get the nested dictionary for each top-level key
        const nestedDict = mainDict[key];

        // Sort the nested dictionary by its keys
        const sortedNestedDict = Object.entries(nestedDict)
            .sort(([keyA], [keyB]) => parseFloat(keyA) - parseFloat(keyB)) // Parse keys as numbers for sorting
            .reduce((acc, [k, v]) => {
                acc[k] = v; // Reconstruct the sorted dictionary
                return acc;
            }, {});

        // Assign the sorted dictionary back to the top-level key in the main dictionary
        mainDict[key] = sortedNestedDict;
    });

    return mainDict;
};

/**
 * Processes data and configuration to create a heatmap trace for plotting.
 * @param {Object} uds - The dataset containing data rows and columns.
 * @param {Object} config - Configuration object specifying plot settings.
 * @param {Object} xData - Data associated with the x-axis.
 * @param {Object} yData - Data associated with the y-axis.
 * @returns {Object} - A trace object for rendering a heatmap.
 */
export const processHeatmap = (
    uds,
    config,
    xData,
    yData,
    combinedUDS = UNDEFINED
) => {
    // make label lists
    const xAxisLabels = [];
    const yAxisLabels = [];

    // Extract and prepare labels for x and y axes depending on fgbg or not
    if (combinedUDS === UNDEFINED) {
        uds.data.forEach((row) => {
            addAxisLabels(X_AXIS, row, uds, config, xAxisLabels);
            addAxisLabels(Y_AXIS, row, uds, config, yAxisLabels);
        });
    } else {
        combinedUDS.data.forEach((row) => {
            addAxisLabels(X_AXIS, row, combinedUDS, config, xAxisLabels);
            addAxisLabels(Y_AXIS, row, combinedUDS, config, yAxisLabels);
        });
    }

    prepAxisData(xAxisLabels, xData);
    prepAxisData(yAxisLabels, yData);

    // Collect in one place the unique labels, unique numeric reps, tick labels, and tick vals for each axis
    processArrayLabelList(xData);
    processArrayLabelList(yData);

    const crossTab = buildCrossTab(uds, xData, yData, config);

    // now we need to aggregate as selected
    // either sum, average, or count (if not a numeric field, this will be set to count)
    const aggType = config[AGG_HOW];
    const crosstabCopy = structuredClone(crossTab);
    const keys = Object.keys(crosstabCopy);

    // Perform data aggregation by iterating over the cross-tab matrix
    for (const key of keys) {
        const subKeys = Object.keys(crosstabCopy[key]);
        for (const subKey of subKeys) {
            const sumVal = crosstabCopy[key][subKey].reduce((a, b) => a + b, 0);
            const lenVal = crosstabCopy[key][subKey].length;
            // Switch statement to determine how to populate crosstabCopy based on the aggregation type
            switch (aggType) {
                case SUM:
                    // sumVal should be the total sum of the items being aggregated.
                    crosstabCopy[key][subKey] = sumVal;
                    break;

                case AVERAGE:
                    // dividing sumVal by lenVal (number of items) and assign it.
                    crosstabCopy[key][subKey] = sumVal / lenVal;
                    break;

                case COUNT:
                    crosstabCopy[key][subKey] = lenVal;
                    break;

                default:
                    // Optionally handle unexpected aggregation types.
                    // This could log a warning or throw an error to
                    // indicate that the aggType was not recognized.
                    console.warn(`Unhandled aggregation type: ${aggType}`);
                    break;
            }
        }
    }

    // Fill in any missing values in the cross-tab matrix with zeroes
    // this is the part that makes creating a evenly-spaced axis list difficult
    // because if we have values that fall between, how do we color the heatmap?
    yData.axisTickValues.forEach((y) => {
        xData.axisTickValues.forEach((x) => {
            if (!crosstabCopy.hasOwnProperty(y)) {
                crosstabCopy[y] = {};
            }
            if (!crosstabCopy[y].hasOwnProperty(x)) {
                crosstabCopy[y][x] = 0;
            }
        });
    });

    const sortedDict = sortNestedDictsByValues(crosstabCopy);
    // Retrieve 2D array of aggregated leaf values from the sorted matrix
    const zVals = getLeafValues(sortedDict);

    // Construct hover info for the heatmap to include squares with values of 0
    // so we iterate on z_vals
    const hoverArray = zVals.map((zRow, rowIdx) => {
        const newList = [];
        zRow.forEach((zValue, colIdx) => {
            const tmpList = [];
            tmpList.push(config[X_AXIS].field);
            tmpList.push(xData.axisTickLabels[colIdx]);
            tmpList.push(config[Y_AXIS].field);
            tmpList.push(yData.axisTickLabels[rowIdx]);
            tmpList.push(config[AGG_BY].field);
            tmpList.push(zValue);
            tmpList.push(config[AGG_HOW]);
            newList.push(tmpList);
        });
        return newList;
    });

    // Define the heatmap trace object with styling and annotation settings
    const heatmapTrace = {
        type: 'heatmap',
        x: xData.uniqueItemValues,
        y: yData.uniqueItemValues,
        z: zVals,
        legendgroup: '1',
        // TODO: This is a temporary good-enough
        // Ideally in the future the legends would adjust to accomodate each other
        // maybe limit the scatterplot to no more than 10 items,
        // colorbar length grows or shrinks to fit the space
        colorbar: {
            x: 1.0,
            y: 0.2,
            len: 0.5,
            title: {
                text: config[AGG_BY].hasOwnProperty(GRANULARITY)
                    ? config[AGG_BY].field + '-' + config[AGG_BY].granularity
                    : config[AGG_BY].field,
                font: {size: 8},
            },
        },
        colorscale: [
            // greys
            ['0.0', LIGHT_GREY], // Light grey at the low end
            ['1.0', DARK_GREY], // Dark grey at the high end
        ],
        customdata: hoverArray,
        hoverlabel: {namelength: 0}, // Hide trace name in hover labels
        hovertemplate:
            '%{customdata[0]}: %{customdata[1]}<br>%{customdata[2]}: %{customdata[3]}<br>%{customdata[6]} %{customdata[4]}: %{customdata[5]}<br><extra></extra>',
    };

    return heatmapTrace; // Return the constructed heatmap trace
};
