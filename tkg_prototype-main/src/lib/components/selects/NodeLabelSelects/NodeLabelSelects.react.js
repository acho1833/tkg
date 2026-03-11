import React, {useState} from 'react';
import {VisOption} from '../../VisOption';
import {FeatureSelect} from '../FeatureSelects';
import {NODE_LABEL} from '../../constants';

import './nodeLabelSelects.css';

export const NodeLabelSelects = (props) => {
    const {options = [], label = '', selections, onSelect} = props;

    const [features, setFeatures] = useState(selections || {});

    const handleSelections = (key, selections) => {
        if (onSelect) {
            onSelect(key, selections);
        }
    };

    const updateFeature = (feature, node) => {
        setFeatures((prev) => {
            const featuresCopy = {...prev};
            featuresCopy[node] = feature.id;
            handleSelections(NODE_LABEL, {...featuresCopy});
            return featuresCopy;
        });
    };

    const renderedSelects = Object.keys(options).map((node) => {
        const nodeOptions = options[node];
        const value = features[node];

        return (
            <div className="select-by-node" key={node}>
                <div className="select-label">{node}</div>
                <FeatureSelect
                    options={nodeOptions}
                    selectedOption={value ? {id: value, value} : undefined}
                    onSelect={(feature) => {
                        updateFeature(feature, node);
                    }}
                />
            </div>
        );
    });

    return (
        <div className="node-label-selects">
            <VisOption label={label || 'Node Labels'}>
                <div className="selects">
                    <div className="selects-list">{renderedSelects}</div>
                </div>
            </VisOption>
        </div>
    );
};
