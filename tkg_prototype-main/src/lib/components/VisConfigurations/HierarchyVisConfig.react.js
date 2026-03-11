import React, {useCallback} from 'react';
import {AggregationRadio} from '../radios';
import {RadioGroup} from '@blueprintjs/core';
import {MixedFeatureSelects} from '../selects/MixedFeatureSelects';
import {VisOption} from '../VisOption';
import {getColumnAndField} from '../../utils';
import {ORDERING, COUNT, SUM, AVERAGE, AGG_BY, AGG_HOW} from '../constants';

const AGGREGATION_OPTIONS = [COUNT, SUM, AVERAGE];

export const HierarchyVisConfig = (props) => {
    const {featureOptions, continuousOptions, config = {}, onConfig} = props;

    const handleConfig = (newConfig) => {
        if (onConfig) {
            onConfig(newConfig);
        }
    };

    const doUpdateConfig = useCallback(
        (key, value) => {
            const updatedConfig = structuredClone(config);
            updatedConfig[key] = value;
            handleConfig({...updatedConfig});
        },
        [config]
    );

    const handleAggregateBy = (value) => {
        const {id} = value;
        const {column, field} = getColumnAndField(id);
        doUpdateConfig(AGG_BY, {column, field, id, value: id});
    };

    const handleAggregateHow = (evt) => {
        const how = evt.target.value;
        doUpdateConfig(AGG_HOW, how);
    };

    const selectedHow = config[AGG_HOW] || COUNT;
    const selectedBy = config[AGG_BY] ? config[AGG_BY] : undefined;

    const aggregationRadios = AGGREGATION_OPTIONS.map((option) => {
        return (
            <AggregationRadio
                key={option}
                field={option}
                selectedHow={selectedHow}
                selectedBy={selectedBy}
                options={continuousOptions}
                onSelectHow={handleAggregateHow}
                onSelectBy={handleAggregateBy}
            />
        );
    });

    return (
        <div className="hierarchy-vis-config vis-config">
            <MixedFeatureSelects
                label="Ordering"
                options={featureOptions}
                onSelect={(selections) => {
                    doUpdateConfig(ORDERING, selections);
                }}
                selections={config[ORDERING]}
            />
            <VisOption
                label="Aggregate Leaves By"
                className="aggregation-select feature-select"
            >
                <div className="aggregation-options">
                    <RadioGroup>{aggregationRadios}</RadioGroup>
                </div>
            </VisOption>
        </div>
    );
};
