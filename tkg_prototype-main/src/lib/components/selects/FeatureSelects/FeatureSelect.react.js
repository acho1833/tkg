import React, {useState, useCallback, useEffect} from 'react';
import {FontAwesomeIcon as Icon} from '@fortawesome/react-fontawesome';
import {faTrash} from '@fortawesome/free-solid-svg-icons';
import {FeatureDropdown} from './FeatureDropdown.react';
import {VisOption} from '../../VisOption';

export const FeatureSelect = (props) => {
    const {
        label = '',
        className = '',
        index: selectIndex,
        options,
        selectedOption,
        temporalSubmenus,
        onSelect,
        onRemove,
    } = props;

    const [selection, setSelection] = useState(selectedOption);

    const handleSelect = (value) => {
        setSelection(value);
        if (onSelect) {
            onSelect(value, selectIndex);
        }
    };

    const handleRemove = useCallback(() => {
        onRemove(selectIndex);
    }, [selectIndex, onRemove]);

    let deleteButton = undefined;

    if (onRemove) {
        deleteButton = (
            <button className="tkg-button" onClick={handleRemove}>
                <Icon icon={faTrash} />
            </button>
        );
    }

    useEffect(() => {
        if (selectedOption !== selection) {
            setSelection(selectedOption);
        }
    }, [selectedOption]);

    return (
        <VisOption
            label={label}
            className={`feature-select${className ? ` ${className}` : ''}`}
        >
            <FeatureDropdown
                selectedOption={selection}
                options={options}
                temporalSubmenus={temporalSubmenus}
                onSelect={handleSelect}
            />
            {deleteButton}
        </VisOption>
    );
};
