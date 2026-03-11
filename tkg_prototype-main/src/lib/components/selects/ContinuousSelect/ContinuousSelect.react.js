import React, {useCallback} from 'react';
import {FontAwesomeIcon as Icon} from '@fortawesome/react-fontawesome';
import {faTrash} from '@fortawesome/free-solid-svg-icons';
import {FeatureDropdown} from '..';

const isNumeric = (value) => {
    return typeof value === 'number';
};

export const ContinuousSelect = (props) => {
    const {
        results,
        index: selectIndex,
        selectedOption,
        onRemove,
        onSelect,
    } = props;

    const handleSelect = useCallback(
        (value) => {
            if (onSelect) {
                onSelect(value, selectIndex);
            }
        },
        [selectIndex, onSelect]
    );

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

    let options = [];

    if (results) {
        results.columns.forEach((column, index) => {
            Object.keys(results.nodes[results.data[0][index]]).forEach(
                (key) => {
                    const value = results.nodes[results.data[0][index]][key];

                    if (isNumeric(value)) {
                        const columnLabel =
                            results.nodes[results.data[0][index]]['_label'];
                        const nodeLabel = `${column}:${columnLabel}`;

                        options.push({
                            id: `${nodeLabel}.${key}`,
                            value: `${nodeLabel}.${key}`,
                        });
                    }
                }
            );
        });
    }

    return (
        <div className="continuous-select">
            <FeatureDropdown
                selectedOption={selectedOption}
                options={options}
                onSelect={handleSelect}
            />
            {deleteButton}
        </div>
    );
};
