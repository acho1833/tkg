import React from 'react';
import {Button} from '@blueprintjs/core';
import {FontAwesomeIcon as Icon} from '@fortawesome/react-fontawesome';
import {faMaximize, faMinimize} from '@fortawesome/free-solid-svg-icons';

export const MaximizeButton = (props) => {
    const {maximized, onMaximize} = props;

    return (
        <Button
            className="action-button maximize-button"
            title={`${maximized ? 'Normal size' : 'Maximize'}`}
            onClick={onMaximize}
        >
            <Icon icon={maximized ? faMinimize : faMaximize} />
        </Button>
    );
};
