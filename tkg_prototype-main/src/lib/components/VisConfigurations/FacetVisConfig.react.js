import React, {useCallback} from 'react';
import {FeatureSelect, FilterFieldSelect, RadioFeatureSelect} from '../selects';
import {
    X_AXIS,
    Y_AXIS,
    SCATTER_DOTS_COLOR,
    NONE,
    VALUE,
    UNSET,
    GRANULARITY,
} from '../constants';
import {getColumnAndField} from '../../utils';

export const FacetVisConfig = (props) => {
    const {
        featureOptions,
        temporalOptions,
        continuousOptions,
        granularTemporalOptions,
        config = {},
        onConfig,
        query,
    } = props;

    const handleConfig = (newConfig) => {
        if (onConfig) {
            onConfig(newConfig);
        }
    };

    const doUpdateConfig = useCallback(
        (key, value) => {
            const updatedConfig = JSON.parse(JSON.stringify(config));
            updatedConfig[key] = value;
            if (value.id === NONE || value.id === UNSET) {
                delete updatedConfig[key];
            }
            handleConfig(updatedConfig);
        },
        [config]
    );

    // so this is updating config - we need to do similar for our filter component
    const handleSelection = (key, value) => {
        const updatedOption = {};

        if (value.id) {
            updatedOption[VALUE] = value.id;
            updatedOption.id = value.id;
        } else if (value.item && value.option) {
            updatedOption[VALUE] = value.item.id;
            updatedOption.id = value.item.id;
            updatedOption[GRANULARITY] = value.option.id;
        } else if (value[VALUE] === UNSET) {
            updatedOption.id = UNSET;
        }

        const {column, field} = getColumnAndField(updatedOption.id);
        updatedOption['column'] = column;
        updatedOption['field'] = field;
        doUpdateConfig(key, updatedOption);
    };

    return (
        <div className="baseline-config vis-config">
            <FeatureSelect
                label="X Axis"
                options={featureOptions}
                selectedOption={config[X_AXIS]}
                temporalSubmenus={true}
                onSelect={(selection) => {
                    handleSelection(X_AXIS, selection);
                }}
            />
            <FeatureSelect
                label="Y Axis"
                options={featureOptions}
                selectedOption={config[Y_AXIS]}
                temporalSubmenus={true}
                onSelect={(selection) => {
                    handleSelection(Y_AXIS, selection);
                }}
            />
            <RadioFeatureSelect
                label="Z Axis"
                className="z-axis-radio"
                config={config}
                continuousOptions={continuousOptions}
                featureOptions={featureOptions}
                onConfig={onConfig}
            ></RadioFeatureSelect>
            <FeatureSelect
                label="Scatterplot Color"
                options={featureOptions}
                selectedOption={config[SCATTER_DOTS_COLOR]}
                temporalSubmenus={true}
                onSelect={(selection) => {
                    handleSelection(SCATTER_DOTS_COLOR, selection);
                }}
            />
            {query.data && (
                <FilterFieldSelect
                    featureOptions={featureOptions}
                    config={config}
                    onConfig={onConfig}
                    continuousOptions={continuousOptions}
                    temporalOptions={temporalOptions}
                    granularTemporalOptions={granularTemporalOptions}
                    uds={query.data} // can this be processed at same point as options?
                ></FilterFieldSelect>
            )}
        </div>
    );
};
