import React, {useCallback} from 'react';
import {TemporalSelects} from '../selects/TemporalSelects';
import {FeatureSelect} from '../selects/FeatureSelects';
import {NodeLabelSelects} from '../selects/NodeLabelSelects';
import {X_AXIS, NODE_COLOR, NODE_LABEL} from '../constants';

export const HypergraphConfig = (props) => {
    const {
        featureOptions,
        temporalOptions,
        allOptionsByNode = {},
        config = {},
        onConfig,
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
            handleConfig({...updatedConfig});
        },
        [config]
    );

    return (
        <div className="hypergraph-config vis-config">
            <TemporalSelects
                options={temporalOptions}
                onSelect={(selections) => {
                    doUpdateConfig(X_AXIS, selections);
                }}
                selections={config[X_AXIS]}
            />
            <FeatureSelect
                label="Color By"
                options={featureOptions}
                selectedOption={config[NODE_COLOR]}
                onSelect={(selection) => {
                    doUpdateConfig(NODE_COLOR, selection);
                }}
            />
            <NodeLabelSelects
                options={allOptionsByNode}
                selections={config[NODE_LABEL]}
                onSelect={doUpdateConfig}
            />
        </div>
    );
};
