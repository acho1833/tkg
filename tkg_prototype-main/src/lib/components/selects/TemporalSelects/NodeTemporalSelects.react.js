import React, {useState} from 'react';
import {VisOption} from '../../VisOption';
import {FeatureSelect} from '../FeatureSelects';
import {TemporalGranularitySelect} from './TemporalGranularitySelect.react';
import {DATE_GRANULARITY, DATES} from '../../constants';

import './temporalSelects.css';

export const NodeTemporalSelects = (props) => {
    const {
        options = [],
        label = '',
        selections,
        selectedGranularity,
        onSelect,
    } = props;

    const [temporalFeatures, setTemporalFeatures] = useState(selections || {});

    const [granularity, setGranularity] = useState(selectedGranularity);

    const handleSelections = (key, selections) => {
        if (onSelect) {
            onSelect(key, selections);
        }
    };

    const updateTemporalFeature = (feature, node) => {
        setTemporalFeatures((prev) => {
            const featuresCopy = {...prev};
            featuresCopy[node] = feature.id;
            handleSelections(DATES, {...featuresCopy});
            return featuresCopy;
        });
    };

    const handleGranularity = (selection) => {
        setGranularity(selection);
        handleSelections(DATE_GRANULARITY, selection);
    };

    const renderedSelects = Object.keys(options).map((node) => {
        const nodeOptions = options[node];

        const value = temporalFeatures[node];

        return (
            <div className="select-by-node" key={node}>
                <div className="select-label">{node}</div>
                <FeatureSelect
                    className="temporal-select"
                    options={nodeOptions}
                    selectedOption={value ? {id: value, value} : undefined}
                    onSelect={(feature) => {
                        updateTemporalFeature(feature, node);
                    }}
                />
            </div>
        );
    });

    return (
        <div className="temporal-options-by-node">
            <VisOption label={label || 'Temporal Features'}>
                <div className="temporal-selects">
                    <div className="selects-list">{renderedSelects}</div>
                </div>
            </VisOption>
            {granularity !== undefined && (
                <TemporalGranularitySelect
                    onSelect={handleGranularity}
                    selection={granularity}
                />
            )}
        </div>
    );
};
