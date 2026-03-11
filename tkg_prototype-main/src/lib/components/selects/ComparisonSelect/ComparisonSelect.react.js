import React from 'react';
import {SingleNumberSelect} from './SingleNumberSelect.react';
import {RangeNumberSelect} from './RangeNumberSelect.react';
import {FieldValueSelect} from './FieldValueSelect.react';
import {
    FIELD_VALUE_SELECT,
    SINGLE_NUMBER_SELECT,
    RANGE_NUMBER_SELECT,
} from '../FilterFieldSelect';

import './comparisonSelect.css';

export const ComparisonSelect = (props) => {
    const {
        config,
        min,
        max,
        stepSize,
        roundingFactor,
        convertedList,
        inputWidgetName,
        onUpdateConfig,
    } = props;

    let renderedSelect = undefined;
    const shouldRenderSliders = isFinite(min) && isFinite(max);

    let selectClass = '';

    switch (inputWidgetName) {
        case FIELD_VALUE_SELECT: {
            renderedSelect = (
                <FieldValueSelect
                    options={convertedList}
                    config={config}
                    onUpdateConfig={onUpdateConfig}
                />
            );
            break;
        }
        case SINGLE_NUMBER_SELECT: {
            selectClass = ' slider-select';
            renderedSelect = shouldRenderSliders && stepSize && (
                <SingleNumberSelect
                    config={config}
                    min={min}
                    max={max}
                    stepSize={stepSize}
                    roundingFactor={roundingFactor}
                    onUpdateConfig={onUpdateConfig}
                />
            );
            break;
        }
        case RANGE_NUMBER_SELECT: {
            selectClass = ' slider-select';
            renderedSelect = shouldRenderSliders && stepSize && (
                <RangeNumberSelect
                    config={config}
                    min={min}
                    max={max}
                    stepSize={stepSize}
                    roundingFactor={roundingFactor}
                    onUpdateConfig={onUpdateConfig}
                />
            );
            break;
        }
    }

    return (
        <div className={`comparison-select${selectClass}`}>
            {renderedSelect}
        </div>
    );
};
