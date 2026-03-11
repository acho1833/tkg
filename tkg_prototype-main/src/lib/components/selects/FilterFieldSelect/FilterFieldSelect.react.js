import React, {useCallback} from 'react';
import {FeatureDropdown} from '../FeatureSelects';
import {VisOption} from '../../VisOption';
import {ComparisonSelect} from '../ComparisonSelect';
import {getColumnAndField} from '../../../utils';
import {
    COMPARISON_FILTER,
    COMPARISON,
    VALUE,
    GRANULARITY,
} from '../../constants';
import {
    getFieldValuesForWidget,
    getStepAndRange,
    getUpdatedConfig,
    getValuesList,
} from '.';

import './filterFieldSelect.css';

export const FilterFieldSelect = (props) => {
    const {featureOptions, config, onConfig, uds} = props;

    const updateConfig = useCallback(
        (newConfig) => {
            if (onConfig) {
                onConfig(newConfig);
            }
        },
        [onConfig]
    );

    const handleConfig = useCallback(
        (key, value) => {
            if (
                !config[key] ||
                value.id !== config[key].id ||
                value[GRANULARITY] !== config[key][GRANULARITY] ||
                value[VALUE] !== config[key][VALUE]
            ) {
                const updatedConfig = getUpdatedConfig(key, value, config);
                updateConfig(updatedConfig);
            }
        },
        [config, updateConfig]
    );

    const handleComparisonFilter = (key, value) => {
        let updatedOption = {};

        if (value.id) {
            updatedOption = {...value};
        } else if (value.item && value.option) {
            updatedOption[VALUE] = value.item.id;
            updatedOption.id = value.item.id;
            updatedOption[GRANULARITY] = value.option.id;
        }

        const {column, field} = getColumnAndField(updatedOption.id);
        updatedOption['column'] = column;
        updatedOption['field'] = field;

        handleConfig(key, updatedOption);
    };

    const listOfValues = getValuesList(uds, config[COMPARISON_FILTER]);

    const {stepSize, min, max, roundingFactor} = getStepAndRange(listOfValues);

    const {convertedList, inputWidgetName, comparisonOptions} =
        getFieldValuesForWidget(listOfValues, config);

    return (
        <VisOption
            label="Scatterplot Filter"
            className="aggregation-select feature-select"
        >
            <div className="outer-filter-comp-row">
                <FeatureDropdown
                    selectedOption={config[COMPARISON_FILTER]}
                    onSelect={(selection) => {
                        handleComparisonFilter(COMPARISON_FILTER, selection);
                    }}
                    options={featureOptions}
                    temporalSubmenus={true}
                />
                <FeatureDropdown
                    selectedOption={config[COMPARISON]}
                    onSelect={(selection) => {
                        handleConfig(COMPARISON, selection);
                    }}
                    options={comparisonOptions}
                />
                <ComparisonSelect
                    config={config}
                    min={min}
                    max={max}
                    stepSize={stepSize}
                    roundingFactor={roundingFactor}
                    convertedList={convertedList}
                    inputWidgetName={inputWidgetName}
                    onUpdateConfig={handleConfig}
                />
            </div>
        </VisOption>
    );
};
