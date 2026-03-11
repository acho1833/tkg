import React, {useCallback} from 'react';
import {FeatureSelect} from '../selects/FeatureSelects';
import {Y_AXIS, LINE_COLOR, START_TIME, END_TIME, NONE} from '../constants';
import {getColumnAndField} from '../../utils';

export const BaselineVisConfig = (props) => {
    const {temporalOptions, nonTemporalOptions, config = {}, onConfig} = props;

    const handleConfig = (newConfig) => {
        if (onConfig) {
            onConfig(newConfig);
        }
    };

    const doUpdateConfig = useCallback(
        (key, value) => {
            const updatedConfig = JSON.parse(JSON.stringify(config));
            updatedConfig[key] = value;
            if (value.id === NONE) {
                delete updatedConfig[key];
            }
            handleConfig(updatedConfig);
        },
        [config]
    );

    const handleSelection = (key, value) => {
        const id = value.id;
        const {column, field} = getColumnAndField(id);
        const itemVal = value.value;

        doUpdateConfig(key, {column, field, id, value: itemVal});
    };

    return (
        <div className="baseline-config vis-config">
            <FeatureSelect
                label="Start Time"
                options={temporalOptions}
                selectedOption={config[START_TIME]}
                onSelect={(selection) => {
                    handleSelection(START_TIME, selection);
                }}
            />
            <FeatureSelect
                label="End Time"
                options={temporalOptions}
                selectedOption={config[END_TIME]}
                onSelect={(selection) => {
                    handleSelection(END_TIME, selection);
                }}
            />
            <FeatureSelect
                label="Y Axis"
                options={nonTemporalOptions}
                selectedOption={config[Y_AXIS]}
                onSelect={(selection) => {
                    handleSelection(Y_AXIS, selection);
                }}
            />
            <FeatureSelect
                label="Color"
                options={nonTemporalOptions}
                selectedOption={config[LINE_COLOR]}
                onSelect={(selection) => {
                    handleSelection(LINE_COLOR, selection);
                }}
            />
        </div>
    );
};
