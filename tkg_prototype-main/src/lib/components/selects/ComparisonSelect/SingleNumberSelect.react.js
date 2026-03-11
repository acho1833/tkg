import React, {useEffect, useCallback} from 'react';
import {Slider} from '@blueprintjs/core';
import {COMPARISON_VALUE} from '../../constants';
import {getRenderedLabel} from '.';

export const SingleNumberSelect = (props) => {
    const {config, min, max, stepSize, roundingFactor, onUpdateConfig} = props;

    useEffect(() => {
        if (
            !(
                config[COMPARISON_VALUE] &&
                typeof config[COMPARISON_VALUE].value === 'number'
            )
        ) {
            if (typeof min !== 'undefined') {
                if (onUpdateConfig) {
                    onUpdateConfig(COMPARISON_VALUE, {
                        value: min,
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
        <div className="single-number-select">
            <Slider
                min={min}
                max={max}
                stepSize={stepSize}
                labelValues={[min, max]}
                labelRenderer={renderLabel}
                onChange={handleUpdate}
                value={
                    config[COMPARISON_VALUE] && config[COMPARISON_VALUE].value
                }
            />
        </div>
    );
};
