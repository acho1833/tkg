import {
    TEMPORAL,
    NUMERIC,
    CATEGORICAL,
    MISSING_PROPERTY_STRING_DESCRIPTOR,
    DAY_OF_MONTH,
    MONTH_OF_YEAR,
    YEAR,
    HOUR_OF_DAY,
    DAY_OF_YEAR,
    ISO_WEEK_OF_YEAR,
    ISO_DAY_OF_WEEK,
} from '../components/constants';
import {formatters} from './formatters';

export {debounce} from './debounce';

export const isTemporal = (value) => {
    let match = false;
    if (value && value.match) {
        match = value.match(
            /^(\d{4})\-(\d{2})\-(\d{2}) (\d{2}):(\d{2}):(\d{2})$/
        );
    }
    return match;
};

export const isNotTemporal = (value) => {
    let match = false;
    if (value && value.match) {
        match = !value.match(
            /^(\d{4})\-(\d{2})\-(\d{2}) (\d{2}):(\d{2}):(\d{2})$/
        );
    }
    return match;
};

const isNumeric = (value) => {
    return !isNaN(value) && !isNaN(parseFloat(value));
};

const getOptions = (results, test, granularity = false) => {
    const options = [];

    if (results) {
        results.columns.forEach((column, index) => {
            Object.keys(results.nodes[results.data[0][index]]).forEach(
                (key) => {
                    const value = results.nodes[results.data[0][index]][key];

                    if (test(value)) {
                        const columnLabel =
                            results.nodes[results.data[0][index]]['_label'];
                        const nodeLabel = `${column}:${columnLabel}`;
                        const option = {
                            id: `${nodeLabel}.${key}`,
                            value: `${nodeLabel}.${key}`,
                        };
                        if (isTemporal(value) && granularity) {
                            option[TEMPORAL] = true;
                        }
                        options.push(option);
                    }
                }
            );
        });
    }
    return options;
};

const getOptionsByNode = (results, test) => {
    const options = {};

    if (results) {
        results.columns.forEach((column, index) => {
            Object.keys(results.nodes[results.data[0][index]]).forEach(
                (key) => {
                    const value = results.nodes[results.data[0][index]][key];

                    if (!test || test(value)) {
                        const columnLabel =
                            results.nodes[results.data[0][index]]['_label'];
                        const nodeLabel = `${column}:${columnLabel}`;

                        if (options[nodeLabel]) {
                            options[nodeLabel].push({
                                id: key,
                                value: key,
                            });
                        } else {
                            options[nodeLabel] = [
                                {
                                    id: key,
                                    value: key,
                                },
                            ];
                        }
                    }
                }
            );
        });
    }

    return options;
};

export const getTemporalOptions = (results) => {
    const options = getOptions(results, isTemporal);
    return options;
};

export const getGranularTemporalOptions = (results) => {
    const options = getOptions(results, isTemporal, true);
    return options;
};

export const getNonTemporalOptions = (results) => {
    const options = getOptions(results, isNotTemporal);
    return options;
};

export const getTemporalOptionsByNode = (results) => {
    const options = getOptionsByNode(results, isTemporal);
    return options;
};

export const getAllOptionsByNode = (results) => {
    const options = getOptionsByNode(results);
    return options;
};

export const getContinuousOptions = (results) => {
    const options = getOptions(results, isNumeric);
    return options;
};

export const getFeatureOptions = (results) => {
    const options =
        (results &&
            results.columns.flatMap((column, index) => {
                const columnLabel =
                    results.nodes[results.data[0][index]]['_label'];
                const nodeLabel = `${column}:${columnLabel}`;

                const fields = Object.keys(
                    results.nodes[results.data[0][index]]
                ).map((key) => {
                    const option = {
                        id: `${nodeLabel}.${key}`,
                        value: `${nodeLabel}.${key}`,
                    };

                    const value = results.nodes[results.data[0][index]][key];

                    if (isTemporal(value)) {
                        option[TEMPORAL] = true;
                    } else if (isNumeric(value)) {
                        option[NUMERIC] = true;
                    } else {
                        option[CATEGORICAL] = true;
                    }

                    return option;
                });

                return fields;
            })) ||
        [];

    return options;
};

export const getLabel = (d) => {
    if ('_label' in d) {
        return d._label;
    }
    if ('labels' in d) {
        return d.labels[0];
    }
};

export const getAttribute = (data, projection, formatters = {}) => {
    const label = getLabel(data);

    if (label in projection) {
        const key = projection[label];
        const d = data[key];

        if (label in formatters && key in formatters[label]) {
            return formatters[label][key](d);
        } else {
            return d;
        }
    }
};
export const getAttributeString = (data, projection) =>
    getAttribute(data, projection, formatters);

const UNITS_PER_DAY = 1000 * 60 * 60 * 24;

const dayOfYear = (date) => {
    const startOfYear = new Date(date.getFullYear(), 0, 1);
    return Math.ceil((date - startOfYear) / UNITS_PER_DAY);
};

const weekOfYear = (date) => {
    const year = date.getFullYear();
    const startOfYear = new Date(year, 0, 1);
    const firstSundayOfYear = new Date(year, 0, 8 - startOfYear.getDay());
    const weeksSinceFirstSunday =
        (date - firstSundayOfYear) / (7 * UNITS_PER_DAY);

    return Math.ceil(weeksSinceFirstSunday);
};

export const DATE_GRANULARITY_OPTIONS = [
    DAY_OF_MONTH,
    MONTH_OF_YEAR,
    YEAR,
    HOUR_OF_DAY,
    DAY_OF_YEAR,
    ISO_WEEK_OF_YEAR,
    ISO_DAY_OF_WEEK,
];

export const getDateUsingGranularity = (date, granularity) => {
    const newDate = new Date(date);

    if (granularity === DAY_OF_MONTH) {
        return newDate.getDate();
    }
    if (granularity === MONTH_OF_YEAR) {
        return newDate.getMonth();
    }
    if (granularity === YEAR) {
        return newDate.getFullYear();
    }
    if (granularity === HOUR_OF_DAY) {
        return newDate.getHours();
    }
    if (granularity === DAY_OF_YEAR) {
        return dayOfYear(newDate);
    }
    if (granularity === ISO_WEEK_OF_YEAR) {
        return weekOfYear(newDate);
    }
    if (granularity === ISO_DAY_OF_WEEK) {
        return newDate.getDay();
    }

    return newDate;
};

const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const months = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec',
];

export const getDateUsingGranularityString = (date, granularity) => {
    const value = getDateUsingGranularity(date, granularity);

    if (granularity === MONTH_OF_YEAR) {
        return months[value];
    }

    if (granularity === ISO_DAY_OF_WEEK) {
        return weekdays[value];
    }

    if (granularity === HOUR_OF_DAY) {
        return `${value}:00`;
    }

    return String(value);
};

export const capitalize = (value = '  ') => {
    return `${value.charAt(0).toUpperCase()}${value.slice(1)}`;
};

export const capitalizeAndSeparate = (
    value = '',
    delimiters = ['+', '.', '&']
) => {
    for (const delimiter of delimiters) {
        if (value.includes(delimiter)) {
            return value
                .split(delimiter)
                .map((word) => capitalize(word))
                .join(` ${delimiter} `);
        }
    }
    return capitalize(value);
};

export const graphIsUnchanged = (prevProps, nextProps) => {
    const prevConfig = JSON.stringify(prevProps.graph.config || {});
    const nextConfig = JSON.stringify(nextProps.graph.config || {});
    const prevQuery = JSON.stringify(prevProps.graph.query || {});
    const nextQuery = JSON.stringify(nextProps.graph.query || {});
    const prevTimeRange = JSON.stringify(prevProps.timeRange);
    const nextTimeRange = JSON.stringify(nextProps.timeRange);

    return (
        prevConfig === nextConfig &&
        prevQuery === nextQuery &&
        prevTimeRange === nextTimeRange
    );
};

export const getColumnAndField = (value = '') => {
    let column = '';
    let label = '';
    let field = '';

    const columnIndex = value.indexOf(':');

    if (columnIndex < value.length) {
        column = value.slice(0, columnIndex);
    }

    const fieldIndex = value.indexOf('.') + 1;

    if (fieldIndex < value.length) {
        field = value.slice(fieldIndex);
    }

    if (columnIndex < value.length && fieldIndex < value.length) {
        label = value.slice(columnIndex + 1, fieldIndex - 1);
    }

    return {column, label, field};
};

export const getConfiguredProp = (config, key) => {
    let result = undefined;

    const configProp = config[key] && config[key]['id'];
    if (configProp) {
        const {label, field} = getColumnAndField(configProp);
        if (label && field) {
            result = {[label]: field};
        }
    }
    return result;
};

// time function first draft
export const checkRowAgainstTimeRange = (uds, rowIdx, timeRange) => {
    const tmpUDS = {
        columns: uds.columns,
        data: [uds.data[rowIdx]],
        links: uds.links,
        nodes: uds.nodes,
    };
    // get a list of id and value for each temporal option in the row
    // this will be empty if one doesn't exist and that row should be pushed
    const foundTemporalProperties = getTemporalOptions(tmpUDS);
    if (foundTemporalProperties.length === 0) {
        return true;
    } else {
        const truthArray = foundTemporalProperties.map((temporalItemDict) => {
            // we want to retrieve the value of each of these temporal nodes
            // have to add field here
            temporalItemDict.field = temporalItemDict.id.split('.')[1];
            // and a columnIdx
            temporalItemDict.columnIdx = tmpUDS.columns.indexOf(
                temporalItemDict.id.split(':')[0]
            );
            const nodePropertyValue = retrieveProperty(
                tmpUDS,
                uds.data[rowIdx],
                temporalItemDict
            );
            // compare this value to the time range
            // if it is inside, push row (return true to say do this)
            if (
                new Date(nodePropertyValue) >= new Date(timeRange[0]) &&
                new Date(nodePropertyValue) <= new Date(timeRange[1])
            ) {
                return true;
            } else {
                return false;
            }
        });
        return truthArray.some((value) => value === true);
    }
};

const filterBySourceOrTarget = (objects, valueArray) => {
    // Flatten the 2D array into a 1D array
    const flattenedValues = valueArray.flat();

    // Filter objects where either source or target is in the flattened array
    return objects.filter(
        (obj) =>
            flattenedValues.includes(obj.source) ||
            flattenedValues.includes(obj.target)
    );
};

export const constructTimeRangeAwareUDS = (uds, timeRange) => {
    let timeLimitedData = undefined;
    let fewerLinks = undefined;
    if (
        timeRange !== undefined &&
        timeRange[0] !== null &&
        timeRange[1] !== null
    ) {
        timeLimitedData = [];
        uds.data.forEach((row, rowIdx) => {
            if (checkRowAgainstTimeRange(uds, rowIdx, timeRange)) {
                timeLimitedData.push(row);
            }
        });

        fewerLinks = filterBySourceOrTarget(uds.links, timeLimitedData);
    }

    const newUDS = {
        ...uds,
        ...{
            columns: uds.columns,
            // Cannot use length 0 here, need another check
            data: timeLimitedData !== undefined ? timeLimitedData : uds.data,
            links: fewerLinks !== undefined ? fewerLinks : uds.links,
            // We need all the nodes since they are indexed by location
            nodes: uds.nodes,
        },
    };

    return newUDS;
};

// Just return a default value if not found
// May make sense to just add a console log for backup
// Check type use elsewhere
export const retrieveProperty = (uds, row, valuesDict) => {
    let propertyValue;
    if (valuesDict) {
        const nodeIdx = row[valuesDict.columnIdx];
        if (nodeIdx !== undefined) {
            propertyValue = valuesDict.granularity
                ? getDateUsingGranularity(
                      uds.nodes[nodeIdx][valuesDict.field],
                      valuesDict.granularity
                  )
                : uds.nodes[nodeIdx][valuesDict.field];

            if (propertyValue === undefined) {
                propertyValue = MISSING_PROPERTY_STRING_DESCRIPTOR;
                console.warn('Selected field not found', {
                    node: uds.nodes[nodeIdx],
                    field: valuesDict.field,
                });
            }
        }
    }
    return propertyValue;
};

export const getAppDimensions = () => {
    const app = document.getElementsByClassName('app')[0];

    const appRect = app.getClientRects()[0];
    const {width, height} = appRect;

    return {width, height};
};

export const mostCommonTypeInArray = (array) => {
    // Object to store the count of each type
    const typeCounts = {};

    // Iterate through the array and count types
    array.forEach((item) => {
        const itemType = typeof item;
        if (itemType !== undefined) {
            if (typeCounts[itemType]) {
                typeCounts[itemType]++;
            } else {
                typeCounts[itemType] = 1;
            }
        }
    });

    // Find the type with the highest count
    let mostCommon = null;
    let maxCount = 0;
    for (const type in typeCounts) {
        if (typeCounts[type] > maxCount) {
            mostCommon = type;
            maxCount = typeCounts[type];
        }
    }

    return mostCommon;
};
