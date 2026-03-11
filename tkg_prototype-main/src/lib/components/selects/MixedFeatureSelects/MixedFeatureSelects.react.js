import React, {Fragment, useState, useEffect} from 'react';
import {FontAwesomeIcon as Icon} from '@fortawesome/react-fontawesome';
import {faAdd} from '@fortawesome/free-solid-svg-icons';
import {VisOption} from '../../VisOption';
import {MixedFeatureSelect} from './MixedFeatureSelect.react';
import {GRANULARITY} from '../../constants';

import './mixedFeatureSelects.css';

export const MixedFeatureSelects = (props) => {
    const {options, label = '', selections, onSelect} = props;

    const [features, setFeatures] = useState(selections || [undefined]);

    const handleSelections = (value) => {
        if (onSelect) {
            onSelect(value);
        }
    };

    const handleAddSelect = () => {
        setFeatures((prev) => {
            const featuresCopy = [...prev];
            featuresCopy.push(undefined);
            return featuresCopy;
        });
    };

    const updateFeature = (feature, index) => {
        setFeatures((prev) => {
            const featuresCopy = [...prev];
            featuresCopy[index] = feature;
            handleSelections([...featuresCopy]);
            return featuresCopy;
        });
    };

    const handleRemoveFeature = (index) => {
        setFeatures((prev) => {
            const featuresCopy = [...prev];

            if (featuresCopy.length && featuresCopy.length > index) {
                featuresCopy.splice(index, 1);
            }

            handleSelections([...featuresCopy]);
            return featuresCopy;
        });
    };

    useEffect(() => {
        if (
            !selections &&
            features &&
            features.length &&
            features[0] !== undefined
        ) {
            setFeatures([undefined]);
        }
    }, [selections]);

    const addButton = (
        <button className="tkg-button add-button" onClick={handleAddSelect}>
            <Icon icon={faAdd} />
        </button>
    );

    const renderedSelects = features.map((feature, index) => {
        return (
            <Fragment
                key={`${feature && feature.value ? feature.value : ''}${feature && feature[GRANULARITY] ? feature[GRANULARITY] : ''}${index}`}
            >
                <MixedFeatureSelect
                    index={index}
                    options={options}
                    selectedOption={feature}
                    onSelect={updateFeature}
                    onRemove={features.length !== 1 && handleRemoveFeature}
                />
                {index === features.length - 1 && addButton}
            </Fragment>
        );
    });

    return (
        <VisOption label={label}>
            <div className="mixed-feature-selects">
                <div className="selects-list">{renderedSelects}</div>
            </div>
        </VisOption>
    );
};
