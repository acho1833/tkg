import React from 'react';
import {Tooltip} from '@blueprintjs/core';
import {FontAwesomeIcon as Icon} from '@fortawesome/react-fontawesome';

export const MenuButton = (props) => {
    const {buttonClass, buttonIcons = [], message, onClick} = props;

    const renderedIcons = buttonIcons.map((info) => (
        <Icon
            key={info.className}
            className={info.className}
            icon={info.icon}
        />
    ));

    const handleClick = () => {
        if (onClick) {
            onClick();
        }
    };

    return (
        <Tooltip content={message} position="bottom">
            <button
                className={`graph-interaction ${buttonClass}`}
                onClick={handleClick}
            >
                {renderedIcons}
            </button>
        </Tooltip>
    );
};
