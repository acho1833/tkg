import React from 'react';
import {FontAwesomeIcon as Icon} from '@fortawesome/react-fontawesome';
import {faRotateRight} from '@fortawesome/free-solid-svg-icons';
import {Tooltip} from '@blueprintjs/core';

import './refreshLayout.css';

export const RefreshLayout = (props) => {
    const {show, onClick} = props;

    const handleClick = () => {
        if (onClick) {
            onClick();
        }
    };

    return (
        <div className={`refresh-layout${show ? ' show' : ''}`}>
            <Tooltip content="Refresh layout" position="bottom">
                <button
                    className="refresh-layout-button graph-interaction"
                    onClick={handleClick}
                >
                    <Icon icon={faRotateRight} />
                </button>
            </Tooltip>
        </div>
    );
};
