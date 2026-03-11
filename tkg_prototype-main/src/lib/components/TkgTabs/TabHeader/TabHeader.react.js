import React, {useState, useEffect, useCallback} from 'react';
import {Button} from '@blueprintjs/core';
import {FontAwesomeIcon as Icon} from '@fortawesome/react-fontawesome';
import {faPencil, faCopy} from '@fortawesome/free-solid-svg-icons';
import {TabName} from './TabName.react';
import {DeleteTabButton} from './DeleteTabButton.react';
import {PREVENT_TAB_CHANGE} from '../../constants';

import './tabHeader.css';

export const TabHeader = (props) => {
    const {id, title, activeTab, onRenameTab, onRemoveTab, onCopyTab} = props;

    const [editing, setEditing] = useState(false);

    useEffect(() => {
        if (editing) {
            setEditing(false);
        }
    }, [activeTab]);

    const handleEdit = () => {
        setEditing(true);
    };

    const handleName = useCallback(
        (value) => {
            if (onRenameTab) {
                onRenameTab(id, value);
            }
            setEditing(false);
        },
        [id]
    );

    const handleCancelNameChange = () => {
        setEditing(false);
    };

    const handleCopy = useCallback(() => {
        if (onCopyTab) {
            onCopyTab(id);
        }
    }, [id]);

    const handleRemove = useCallback(() => {
        if (onRemoveTab) {
            onRemoveTab(id);
        }
    }, [id, onRemoveTab]);

    return (
        <div className="tab-header">
            <TabName
                title={title}
                editing={editing}
                onChange={handleName}
                onCancel={handleCancelNameChange}
            />
            <div className={`actions ${PREVENT_TAB_CHANGE}`}>
                {!editing && (
                    <Button
                        className="action-button edit-button"
                        title="Rename tab"
                        onClick={handleEdit}
                    >
                        <Icon icon={faPencil} />
                    </Button>
                )}
                <Button
                    className="action-button"
                    title="Copy tab"
                    onClick={handleCopy}
                >
                    <Icon icon={faCopy} />
                </Button>
                <DeleteTabButton title={title} onRemoveTab={handleRemove} />
            </div>
        </div>
    );
};
