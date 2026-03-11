import React from 'react';
import {FeatureDropdown} from '.';
import {VisOption} from '../VisOption';
import {VIS_OPTIONS} from '../constants';

export const VisualizationSelect = (props) => {
    const {selectedVisualization, selectedGraphType, onSelect} = props;

    const options = Object.keys(VIS_OPTIONS).map((key) => ({
        id: key,
        value: VIS_OPTIONS[key].title,
        options: VIS_OPTIONS[key].options,
    }));

    const handleSelectItem = (value) => {
        if (onSelect) {
            onSelect(value);
        }
    };

    const selectedVisType = options.find(
        (option) => option.id === selectedVisualization.id
    );

    return (
        <VisOption label="Visualization Type" className="visualization-select">
            <FeatureDropdown
                selectedOption={selectedVisType}
                selectedSuboption={selectedGraphType}
                options={options}
                onSelect={handleSelectItem}
            />
        </VisOption>
    );
};
