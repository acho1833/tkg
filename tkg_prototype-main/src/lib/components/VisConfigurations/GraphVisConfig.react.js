import React, {useCallback} from 'react';
import {NodeTemporalSelects} from '../selects/TemporalSelects/NodeTemporalSelects.react';
import {FeatureSelect} from '../selects/FeatureSelects';
import {NODE_COLOR, NODE_SIZE, DATES, NONE} from '../constants';

export const GraphVisConfig = (props) => {
    const {
        featureOptions,
        temporalOptionsByNode = {},
        continuousOptions,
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
            if (value.id === NONE) {
                delete updatedConfig[key];
            }
            handleConfig(updatedConfig);
        },
        [config]
    );

    return (
        <div className="graph-vis-config vis-config">
            <NodeTemporalSelects
                options={temporalOptionsByNode}
                onSelect={doUpdateConfig}
                selections={config[DATES]}
                selectedGranularity={undefined}
            />
            <FeatureSelect
                label="Color By"
                options={featureOptions}
                selectedOption={config[NODE_COLOR]}
                onSelect={(selection) => {
                    doUpdateConfig(NODE_COLOR, selection);
                }}
            />
            <FeatureSelect
                label="Node Size"
                options={continuousOptions}
                selectedOption={config[NODE_SIZE]}
                onSelect={(selection) => {
                    doUpdateConfig(NODE_SIZE, selection);
                }}
            />
        </div>
    );
};
