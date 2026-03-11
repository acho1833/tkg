import React, {useCallback, useEffect, useState, useMemo} from 'react';
import {MixedFeatureSelects} from '../selects/MixedFeatureSelects';
import {FeatureSelect} from '../selects/FeatureSelects';
import {ORDERING, GRAPH_TYPE, PARCOORDS, COLOR} from '../constants';

export const ParallelPlotsConfig = (props) => {
    const {
        featureOptions,
        continuousOptions,
        nonTemporalOptions,
        granularTemporalOptions,
        config,
        onConfig,
    } = props;

    const [graphType, setGraphType] = useState(config[GRAPH_TYPE]?.id);
    const parallelCoordinatesOptions = useMemo(() => {
        return [...continuousOptions, ...granularTemporalOptions].sort((a, b) =>
            a.id.localeCompare(b.id)
        );
    }, [continuousOptions, granularTemporalOptions]);

    const colorOptions = useMemo(() => {
        return [...continuousOptions, ...nonTemporalOptions].sort((a, b) =>
            a.id.localeCompare(b.id)
        );
    }, [continuousOptions, nonTemporalOptions]);

    const handleConfig = (newConfig) => {
        if (onConfig) {
            onConfig(newConfig);
        }
    };

    const doUpdateConfig = useCallback(
        (key, value) => {
            const updatedConfig = structuredClone(config);
            updatedConfig[key] = value;
            handleConfig(updatedConfig);
        },
        [config]
    );

    const clearConfig = useCallback(() => {
        const updatedConfig = structuredClone(config);
        delete updatedConfig[ORDERING];
        delete updatedConfig[COLOR];
        handleConfig(updatedConfig);
    }, [config]);

    useEffect(() => {
        if (
            config[GRAPH_TYPE]?.id &&
            graphType &&
            config[GRAPH_TYPE]?.id !== graphType
        ) {
            clearConfig();
        }
        setGraphType(config[GRAPH_TYPE]?.id);
    }, [config[GRAPH_TYPE]?.id]);

    return (
        <div className="parallel-vis-config vis-config">
            <MixedFeatureSelects
                label="Ordering"
                options={
                    config[GRAPH_TYPE]?.id === PARCOORDS
                        ? parallelCoordinatesOptions
                        : featureOptions
                }
                onSelect={(selections) => {
                    doUpdateConfig(ORDERING, selections);
                }}
                selections={config[ORDERING]}
            />
            <FeatureSelect
                label="Color By"
                options={colorOptions}
                selectedOption={config[COLOR]}
                onSelect={(selection) => {
                    doUpdateConfig(COLOR, selection);
                }}
            />
        </div>
    );
};
