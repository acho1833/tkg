import React, {useState, useCallback} from 'react';
import {Button, InputGroup} from '@blueprintjs/core';
import {FontAwesomeIcon as Icon} from '@fortawesome/react-fontawesome';
import {faCheck, faXmark} from '@fortawesome/free-solid-svg-icons';
import {PREVENT_TAB_CHANGE} from '../../constants';

export const TabName = (props) => {
    const {title, editing, onChange, onCancel} = props;

    const [value, setValue] = useState(title);

    const submitNameChange = useCallback(() => {
        if (onChange) {
            onChange(value);
        }
    }, [value]);

    const handleChange = (evt) => {
        setValue(evt.currentTarget.value);
    };

    const handleKeyDown = (evt) => {
        if (evt.key === 'Enter') {
            submitNameChange();
        } else if (evt.key === ' ') {
            evt.preventDefault();
            /* This is needed to help with a bug where the space bar doesn't update the value in the 
            onChange event. Has to do with blueprintjs's Tabs and InputGroup components. */
            setValue(evt.currentTarget.value + evt.key);
        }
    };

    const handleCancel = useCallback(() => {
        if (onCancel) {
            onCancel();
        }
        setValue(title);
    }, [title]);

    return (
        <div className="tab-name">
            {!editing && <div className="name-label">{title}</div>}
            {editing && (
                <div className={`edit-name ${PREVENT_TAB_CHANGE}`}>
                    <InputGroup
                        value={value || 'Untitled'}
                        onChange={handleChange}
                        onKeyDown={handleKeyDown}
                        autoFocus={true}
                    />
                    <Button
                        className="action-button"
                        title="Save new name"
                        onClick={submitNameChange}
                    >
                        <Icon icon={faCheck} />
                    </Button>
                    <Button
                        className="action-button"
                        title="Cancel rename"
                        onClick={handleCancel}
                    >
                        <Icon icon={faXmark} />
                    </Button>
                </div>
            )}
        </div>
    );
};
