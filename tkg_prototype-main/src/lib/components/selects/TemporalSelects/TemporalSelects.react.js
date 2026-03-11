import React, {useState, Fragment} from 'react';
import {FontAwesomeIcon as Icon} from '@fortawesome/react-fontawesome';
import {faAdd} from '@fortawesome/free-solid-svg-icons';
import {VisOption} from '../../VisOption';
import {FeatureSelect} from '../FeatureSelects';
import {TemporalGranularitySelect} from './TemporalGranularitySelect.react';
import {DATE_GRANULARITY} from '../../constants';

import './temporalSelects.css';

export const TemporalSelects = (props) => {
    const {options, label = '', selections, multi, onSelect} = props;

    const [temporalFeatures, setTemporalFeatures] = useState(
        selections || [undefined]
    );

    const handleSelections = (selections) => {
        if (onSelect) {
            onSelect(selections);
        }
    };

    const updateTemporalFeature = (feature, index) => {
        setTemporalFeatures((prev) => {
            const featuresCopy = [...prev];
            featuresCopy[index] = featuresCopy[index]
                ? {...featuresCopy[index], ...{value: feature}}
                : {value: feature};
            handleSelections([...featuresCopy]);
            return featuresCopy;
        });
    };

    const handleGranularity = (granularity) => {
        setTemporalFeatures((prev) => {
            const featuresCopy = prev.map((feature) => {
                const updatedFeature = {...(feature || {})};
                updatedFeature[DATE_GRANULARITY] = granularity;
                return updatedFeature;
            });
            // TODO: this is how it'll be handled once each temporal select has its own granularity select
            // featuresCopy[index][DATE_GRANULARITY] = granularity;
            handleSelections([...featuresCopy]);
            return featuresCopy;
        });
    };

    const handleAddSelect = () => {
        setTemporalFeatures((prev) => {
            const featuresCopy = [...prev];
            featuresCopy.push(undefined);
            return featuresCopy;
        });
    };

    const handleRemoveFeature = (index) => {
        setTemporalFeatures((prev) => {
            const featuresCopy = [...prev];

            if (featuresCopy.length && featuresCopy.length > index) {
                featuresCopy.splice(index, 1);
            }

            handleSelections([...featuresCopy]);
            return featuresCopy;
        });
    };

    let addButton = undefined;

    if (!!multi) {
        addButton = (
            <button className="tkg-button" onClick={handleAddSelect}>
                <Icon icon={faAdd} />
            </button>
        );
    }

    const renderedSelects = temporalFeatures.map((feature, index) => {
        return (
            <Fragment key={index}>
                <FeatureSelect
                    className="temporal-select"
                    index={index}
                    options={options}
                    selectedOption={feature && feature.value}
                    onSelect={updateTemporalFeature}
                    onRemove={!!addButton && handleRemoveFeature}
                />
                {index === temporalFeatures.length - 1 && addButton}
            </Fragment>
        );
    });

    return (
        <div className="temporal-options">
            <VisOption label={label || 'Temporal Feature'}>
                <div className="temporal-selects">
                    <div className="selects-list">{renderedSelects}</div>
                </div>
            </VisOption>
            <TemporalGranularitySelect
                onSelect={handleGranularity}
                selection={
                    temporalFeatures[0]
                        ? temporalFeatures[0][DATE_GRANULARITY]
                        : undefined
                }
            />
        </div>
    );
};
