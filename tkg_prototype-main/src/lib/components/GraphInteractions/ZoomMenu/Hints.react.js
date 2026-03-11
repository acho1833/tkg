import React from 'react';
import {Tooltip} from '@blueprintjs/core';
import {FontAwesomeIcon as Icon} from '@fortawesome/react-fontawesome';
import {faCircleQuestion} from '@fortawesome/free-solid-svg-icons';

export const Hints = () => {
    return (
        <Tooltip
            content={'Ctrl + left-click to pan'}
            position="bottom"
            targetProps={{className: 'hints-popover-target'}}
        >
            <div className="hints">
                <Icon icon={faCircleQuestion} />
            </div>
        </Tooltip>
    );
};
