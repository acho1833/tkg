import React, {useCallback, useMemo} from 'react';
import {FeatureSelect} from '../selects/FeatureSelects';
import {
    X_AXIS,
    Y_AXIS,
    FACET,
    BARMODE,
    GROUP,
    BAR_MODE_OPTIONS,
    NONE,
} from '../constants';
import {getColumnAndField} from '../../utils';
import {VisOption} from '../VisOption';
import {SimpleRadio} from '../radios';
import {RadioGroup} from '@blueprintjs/core';

export const BarChartConfig = (props) => {
    const {featureOptions, continuousOptions, config, onConfig} = props;

    const facetOptions = useMemo(() => {
        return featureOptions
            .filter(
                (option) =>
                    !continuousOptions.some(
                        (contOption) => contOption.id === option.id
                    )
            )
            .sort((a, b) => a.id.localeCompare(b.id));
    }, [featureOptions, continuousOptions]);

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
        const id = value.item ? value.item.id : value.id;
        const {column, field} = getColumnAndField(id);
        const itemVal = value.item ? value.item.value : value.value;
        const granularity = value.option ? value.option.id : undefined;
        doUpdateConfig(key, {column, field, id, granularity, value: itemVal});
    };

    const handleBarMode = (evt) => {
        const how = evt.target.value;
        doUpdateConfig(BARMODE, how);
    };

    const selectedHow = config[BARMODE] || GROUP;

    const barModeRadios = BAR_MODE_OPTIONS.map((option) => {
        return (
            <SimpleRadio
                className="barmode"
                key={option}
                field={option}
                selectedHow={selectedHow}
                onSelectHow={handleBarMode}
            />
        );
    });

    return (
        <div className="bar-chart-config vis-config">
            <FeatureSelect
                label="X Axis"
                options={featureOptions}
                selectedOption={config[X_AXIS]}
                onSelect={(selection) => {
                    handleSelection(X_AXIS, selection);
                }}
                temporalSubmenus={true}
            />
            <FeatureSelect
                label="Y Axis (Optional)"
                options={continuousOptions}
                selectedOption={config[Y_AXIS]}
                onSelect={(selection) => {
                    handleSelection(Y_AXIS, selection);
                }}
            />
            <FeatureSelect
                label="Color By"
                options={facetOptions}
                selectedOption={config[FACET]}
                onSelect={(selection) => {
                    handleSelection(FACET, selection);
                }}
                temporalSubmenus={true}
            />
            <VisOption label="Bar Mode">
                <div>
                    <RadioGroup>{barModeRadios}</RadioGroup>
                </div>
            </VisOption>
        </div>
    );
};
