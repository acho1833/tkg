import React, {useCallback} from 'react';
import {FeatureSelect} from './FeatureSelect.react';

import './featuresSelect.css';

export const FeaturesSelect = (props) => {
    const {results, selectedFeatures, onSelect} = props;

    const handleSelect = useCallback(
        (nodeType, nodeProp, checked) => {
            const updatedFeatures = JSON.parse(
                JSON.stringify(selectedFeatures)
            );

            let index = -1;
            updatedFeatures[nodeType].find((item, i) => {
                if (item._label === nodeProp) {
                    index = i;
                }

                return index > -1;
            });

            if (index > -1) {
                updatedFeatures[nodeType][index].checked = checked;
            }

            if (onSelect) {
                onSelect(updatedFeatures);
            }
        },
        [selectedFeatures]
    );

    let renderedFeatures = [];

    Object.keys(selectedFeatures).forEach((key) => {
        renderedFeatures.push(
            <FeatureSelect
                key={key}
                nodeType={key}
                nodeProps={selectedFeatures[key]}
                onToggle={handleSelect}
            />
        );
    });

    return (
        <div className="features-select">
            <div className="query-section-title">Select Features</div>
            {!results && (
                <div className="query-section-placeholder">
                    Query must be run to select features
                </div>
            )}
            {results && <div className="features-list">{renderedFeatures}</div>}
        </div>
    );
};
