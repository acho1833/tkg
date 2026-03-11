import {getDateUsingGranularity, mostCommonTypeInArray} from '../../../utils';
import {
    NONE,
    UNSET,
    COMPARISON_FILTER,
    COMPARISON,
    COMPARISON_VALUE,
    GRANULARITY,
    TEMPORAL,
    NUMERIC,
    CATEGORICAL,
    MISSING_PROPERTY_STRING_DESCRIPTOR,
    EQUALS,
    EXCLUDES,
    LESS_THAN,
    GREATER_THAN,
    LESS_THAN_OR_EQUAL,
    GREATER_THAN_OR_EQUAL,
    BETWEEN,
    EQUALS_SIGNS,
} from '../../constants';

export {FilterFieldSelect} from './FilterFieldSelect.react';

export const FIELD_VALUE_SELECT = 'fieldValueSelect';
export const SINGLE_NUMBER_SELECT = 'singleNumberSelect';
export const RANGE_NUMBER_SELECT = 'rangeNumberSelect';

export const COMPARISON_OPTIONS = {
    string: [
        {id: EQUALS, value: EQUALS},
        {id: EXCLUDES, value: EXCLUDES},
    ],
    number: [
        {id: LESS_THAN, value: LESS_THAN},
        {id: GREATER_THAN, value: GREATER_THAN},
        {id: LESS_THAN_OR_EQUAL, value: LESS_THAN_OR_EQUAL},
        {id: GREATER_THAN_OR_EQUAL, value: GREATER_THAN_OR_EQUAL},
        {id: EQUALS_SIGNS, value: EQUALS_SIGNS},
        {id: BETWEEN, value: BETWEEN},
    ],
};

export const WIDGET_OPTIONS = {
    [EQUALS]: FIELD_VALUE_SELECT,
    [EXCLUDES]: FIELD_VALUE_SELECT,
    [LESS_THAN]: SINGLE_NUMBER_SELECT,
    [GREATER_THAN]: SINGLE_NUMBER_SELECT,
    [EQUALS_SIGNS]: SINGLE_NUMBER_SELECT,
    [LESS_THAN_OR_EQUAL]: SINGLE_NUMBER_SELECT,
    [GREATER_THAN_OR_EQUAL]: SINGLE_NUMBER_SELECT,
    [BETWEEN]: RANGE_NUMBER_SELECT,
};

export const getValuesList = (data, dataField) => {
    let listOfValues = [];

    if (
        typeof dataField !== 'undefined' &&
        dataField.value &&
        dataField.value !== UNSET
    ) {
        const column = dataField.value.split(':')[0];
        const field = dataField.value.split(':')[1].split('.')[1];
        const idx = data.columns.indexOf(column);
        const arrData = data.data;
        const ndIds = arrData.map((row) => row[idx]);

        ndIds.forEach((nid) => {
            const nd = data.nodes[nid];
            const value = nd[field] || MISSING_PROPERTY_STRING_DESCRIPTOR;
            if (dataField.granularity) {
                listOfValues.push(
                    getDateUsingGranularity(value, dataField.granularity)
                );
            } else {
                listOfValues.push(value);
            }
        });

        const setList = new Set(listOfValues);
        const uniqueValuesList = Array.from(setList);
        listOfValues = uniqueValuesList;
    }

    return listOfValues;
};

export const roundTo = (n, decimalPlaces) => {
    return +(+`${Math.round(
        `${n}e+${decimalPlaces}`
    )}e-${decimalPlaces}`).toFixed(decimalPlaces);
};

const MAX_TRIES = 20;

export const getRoundedStepAndRange = (max, min) => {
    const step = (max - min) / 10;

    let stepSize = 0;
    let roundedMax = max;
    let roundedMin = min;
    let roundingFactor = 0;

    if (step !== 0) {
        if (step < 1) {
            while (stepSize === 0 && roundingFactor < MAX_TRIES) {
                roundingFactor += 1;
                stepSize = roundTo(step, roundingFactor);
                roundedMax = roundTo(max, roundingFactor);
                roundedMin = roundTo(min, roundingFactor);
            }
        } else {
            stepSize = Math.ceil(step);
        }
    }

    return {stepSize, roundedMin, roundedMax, roundingFactor};
};

export const getStepAndRange = (listOfValues = []) => {
    const min = Math.min(...listOfValues);
    const max = Math.max(...listOfValues);

    const {stepSize, roundedMin, roundedMax, roundingFactor} =
        getRoundedStepAndRange(max, min);

    return {
        min: roundedMin,
        max: roundedMax,
        stepSize,
        roundingFactor,
    };
};

export const getFieldValuesForWidget = (listOfValues, config) => {
    let comparisonOptions = [];
    let inputWidget = {};

    if (listOfValues.length) {
        let valuesType = mostCommonTypeInArray(listOfValues);

        // if it's object, it's a date -- so use the number comparison options
        if (valuesType === 'object') {
            valuesType = 'number';
        }

        comparisonOptions = COMPARISON_OPTIONS[valuesType];

        const updatedComparison =
            (config[COMPARISON] && config[COMPARISON].id) ||
            comparisonOptions[0].id;

        inputWidget = getInputWidget(updatedComparison, listOfValues);
    }

    const {convertedList = [], inputWidgetName = FIELD_VALUE_SELECT} =
        inputWidget;

    return {
        convertedList,
        inputWidgetName,
        comparisonOptions,
    };
};

export const getUpdatedConfig = (key, value, config) => {
    const updatedConfig = JSON.parse(JSON.stringify(config));
    updatedConfig[key] = value;

    if (value.id === NONE) {
        delete updatedConfig[key];
    } else {
        if (key === COMPARISON_FILTER) {
            if (!value.value || value.value === UNSET) {
                delete updatedConfig[key];
                delete updatedConfig[COMPARISON];
                delete updatedConfig[COMPARISON_VALUE];
            } else if (
                value[NUMERIC] ||
                value[GRANULARITY] ||
                value[TEMPORAL]
            ) {
                const numericComparison =
                    updatedConfig[COMPARISON] &&
                    COMPARISON_OPTIONS.number.find(
                        (numericOption) =>
                            numericOption.id === updatedConfig[COMPARISON].id
                    );

                if (!numericComparison) {
                    updatedConfig[COMPARISON] = COMPARISON_OPTIONS.number[0];
                }
            } else if (value[CATEGORICAL]) {
                const stringComparison =
                    updatedConfig[COMPARISON] &&
                    COMPARISON_OPTIONS.string.find(
                        (stringOption) =>
                            stringOption.id === updatedConfig[COMPARISON].id
                    );

                if (!stringComparison) {
                    updatedConfig[COMPARISON] = COMPARISON_OPTIONS.string[0];
                }
            }

            delete updatedConfig[COMPARISON_VALUE];
        } else if (key === COMPARISON) {
            if (
                (value && value.id === BETWEEN) ||
                (config[COMPARISON] && config[COMPARISON].id === BETWEEN)
            ) {
                delete updatedConfig[COMPARISON_VALUE];
            } else if (!value || !value.value || value.value === UNSET) {
                delete updatedConfig[COMPARISON];
                delete updatedConfig[COMPARISON_VALUE];
            }
        }
    }

    return updatedConfig;
};

export const getInputWidget = (comparitor, valsList) => {
    const inputWidgetName = WIDGET_OPTIONS[comparitor];

    let convertedList = [];

    switch (inputWidgetName) {
        case FIELD_VALUE_SELECT: {
            convertedList = valsList.reduce((acc, item) => {
                acc.push({id: item, value: item});
                return acc;
            }, []);
            break;
        }
        default: {
            console.log('Something is broken, mate');
            break;
        }
    }

    return {convertedList, inputWidgetName};
};
