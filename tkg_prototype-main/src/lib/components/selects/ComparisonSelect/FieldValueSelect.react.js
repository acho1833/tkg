import React from 'react';
import {FeatureDropdown} from '../FeatureSelects';
import {COMPARISON_VALUE} from '../../constants';
import {getColumnAndField} from '../../../utils';

export const FieldValueSelect = (props) => {
    const {options, config, onUpdateConfig} = props;

    const selectedComparisonValue = config[COMPARISON_VALUE];

    const handleComparisonValue = (key, value) => {
        if (onUpdateConfig) {
            const id = value.id;
            const {column, field} = getColumnAndField(id);
            const itemVal = value.value;

            onUpdateConfig(key, {column, field, id, value: itemVal});
        }
    };

    return (
        <div className="field-value-select">
            <FeatureDropdown
                selectedOption={selectedComparisonValue}
                onSelect={(selection) => {
                    handleComparisonValue(COMPARISON_VALUE, selection);
                }}
                options={options}
            />
        </div>
    );
};
