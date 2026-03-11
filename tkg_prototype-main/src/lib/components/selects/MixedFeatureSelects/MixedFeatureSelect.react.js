import React, {useCallback} from 'react';
import {FontAwesomeIcon as Icon} from '@fortawesome/react-fontawesome';
import {faTrash} from '@fortawesome/free-solid-svg-icons';
import {FeatureSelect} from '../FeatureSelects';
import {GRANULARITY, VALUE} from '../../constants';

import './mixedFeatureSelects.css';

export const MixedFeatureSelect = (props) => {
    const {
        options,
        label = '',
        index,
        selectedOption = {},
        onSelect,
        onRemove,
    } = props;

    const handleSelection = useCallback(
        (value) => {
            if (onSelect) {
                const updatedOption = {};

                if (value.id) {
                    updatedOption[VALUE] = value.id;
                    updatedOption.id = value.id;
                } else if (value.item && value.option) {
                    updatedOption[VALUE] = value.item.id;
                    updatedOption.id = value.item.id;
                    updatedOption[GRANULARITY] = value.option.id;
                }

                onSelect(updatedOption, index);
            }
        },
        [selectedOption, index]
    );

    const handleRemove = useCallback(() => {
        onRemove(index);
    }, [index, onRemove]);

    let deleteButton = undefined;

    if (onRemove) {
        deleteButton = (
            <button className="tkg-button delete-button" onClick={handleRemove}>
                <Icon icon={faTrash} />
            </button>
        );
    }

    return (
        <div className="mixed-feature-select">
            <FeatureSelect
                index={index}
                options={options}
                selectedOption={selectedOption}
                onSelect={(value) => {
                    handleSelection(value, 'value');
                }}
                temporalSubmenus={true}
            />
            {deleteButton}
        </div>
    );
};
