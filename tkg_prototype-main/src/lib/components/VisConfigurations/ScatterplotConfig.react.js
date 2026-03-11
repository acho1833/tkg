import React, {useCallback, useMemo} from 'react';
import {FeatureSelect} from '../selects/FeatureSelects';
import {VisOption} from '../VisOption';
import {SimpleRadio} from '../radios';
import {RadioGroup} from '@blueprintjs/core';
import {
    Y_AXIS,
    LINE_COLOR,
    X_AXIS,
    MARKERS,
    LINES,
    LINES_MARKERS,
    NONE,
    LINE_STYLE,
} from '../constants';
import {getColumnAndField} from '../../utils';

export const ScatterplotConfig = (props) => {
    const {
        featureOptions,
        continuousOptions,
        nonTemporalOptions,
        granularTemporalOptions,
        config,
        onConfig,
    } = props;

    const yAxisOptions = useMemo(() => {
        return [...continuousOptions, ...granularTemporalOptions].sort((a, b) =>
            a.id.localeCompare(b.id)
        );
    }, [continuousOptions, granularTemporalOptions]);

    const lineStyles = [MARKERS, LINES, LINES_MARKERS];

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

    const handleLineStyle = (evt) => {
        const how = evt.target.value;
        doUpdateConfig(LINE_STYLE, how);
    };

    const selectedHow = config[LINE_STYLE] || MARKERS;

    const lineStyleRadios = lineStyles.map((option) => {
        return (
            <SimpleRadio
                className="linestyle"
                key={option}
                field={option}
                selectedHow={selectedHow}
                onSelectHow={handleLineStyle}
            />
        );
    });

    return (
        <div className="scatterplot-config vis-config">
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
                label="Y Axis"
                options={yAxisOptions}
                selectedOption={config[Y_AXIS]}
                onSelect={(selection) => {
                    handleSelection(Y_AXIS, selection);
                }}
                temporalSubmenus={true}
            />
            <FeatureSelect
                label="Color By"
                options={nonTemporalOptions}
                selectedOption={config[LINE_COLOR]}
                onSelect={(selection) => {
                    handleSelection(LINE_COLOR, selection);
                }}
            />
            <VisOption label="Line Style">
                <div>
                    <RadioGroup>{lineStyleRadios}</RadioGroup>
                </div>
            </VisOption>
        </div>
    );
};
