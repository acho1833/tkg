import React, {useState, useCallback} from 'react';
import {Button, InputGroup} from '@blueprintjs/core';
import {FontAwesomeIcon as Icon} from '@fortawesome/react-fontawesome';
import {faFile} from '@fortawesome/free-solid-svg-icons';

const UNTITLED = 'Untitled Query';

export const QueryName = (props) => {
    const {savedName, onSave} = props;

    const [queryName, setQueryName] = useState(savedName || UNTITLED);
    const [querySaved, setQuerySaved] = useState(!!savedName);

    const handleName = (evt) => {
        const {value} = evt.currentTarget;
        setQueryName(value);
    };

    const handleSave = useCallback(() => {
        if (onSave) {
            setQuerySaved(true);
            onSave(queryName);
        }
    }, [queryName, onSave]);

    const handleKeyUp = (evt) => {
        if (evt.key === 'Enter') {
            handleSave();
        }
    };

    return (
        <div className="query-name">
            {!querySaved && (
                <InputGroup
                    value={queryName}
                    onChange={handleName}
                    onKeyUp={handleKeyUp}
                />
            )}
            {querySaved && <div className="saved-query">{queryName}</div>}
            <Button
                className="action-button save-query"
                disabled={!queryName || querySaved || queryName === UNTITLED}
                onClick={handleSave}
            >
                <Icon icon={faFile} />
            </Button>
        </div>
    );
};
