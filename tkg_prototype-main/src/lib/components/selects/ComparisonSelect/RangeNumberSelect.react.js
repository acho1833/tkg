import React, {useEffect, useCallback} from 'react';
import {RangeSlider} from '@blueprintjs/core';
import {COMPARISON_VALUE} from '../../constants';
import {getRenderedLabel} from '.';

export const RangeNumberSelect = (props) => {
    const {config, min, max, stepSize, roundingFactor, onUpdateConfig} = props;

    useEffect(() => {
        if (
            !(config[COMPARISON_VALUE] && config[COMPARISON_VALUE].value.length)
        ) {
            if (typeof min !== 'undefined' && typeof max !== 'undefined') {
                if (onUpdateConfig) {
                    onUpdateConfig(COMPARISON_VALUE, {
                        value: [min, max],
                    });
                }
            }
        }
    }, [config]);

    const handleUpdate = (sliderPositionValue) => {
        if (onUpdateConfig) {
            onUpdateConfig(COMPARISON_VALUE, {
                value: sliderPositionValue,
            });
        }
    };

    const renderLabel = useCallback(
        (value) => {
            const label = getRenderedLabel(value, roundingFactor, config);
            return label;
        },
        [config, roundingFactor]
    );

    return (
        <div className="range-number-select">
            {config[COMPARISON_VALUE] && config[COMPARISON_VALUE].value && (
                <RangeSlider
                    min={min}
                    max={max}
                    stepSize={stepSize}
                    labelValues={[min, max]}
                    labelRenderer={renderLabel}
                    value={config[COMPARISON_VALUE].value}
                    onChange={handleUpdate}
                />
            )}
        </div>
    );
};
