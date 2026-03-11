import React, {useCallback} from 'react';
import {getScale, setScale, resetScale} from 'svg-pan-zoom-container';
import {OverlaysProvider} from '@blueprintjs/core';
import {
    faPlusSquare,
    faMinusSquare,
    faExpand,
    faMaximize,
} from '@fortawesome/free-solid-svg-icons';
import {MenuButton} from './MenuButton.react';
import {Hints} from './Hints.react';

import './zoomMenu.css';

const IN_SCALE = 1.25;
const OUT_SCALE = 0.85;
const MAX = 20;
const MIN = 0.3;

const OPTIONS = {
    minScale: 0.3,
    maxScale: 20,
};

export const ZoomMenu = (props) => {
    const {show, container} = props;

    const handleZoomIn = useCallback(() => {
        const scale = getScale(container);
        const newScale = scale * IN_SCALE;
        setScale(container, Math.min(newScale, MAX), OPTIONS);
    }, [container]);

    const handleZoomOut = useCallback(() => {
        const scale = getScale(container);
        const newScale = scale * OUT_SCALE;
        setScale(container, Math.max(newScale, MIN), OPTIONS);
    }, [container]);

    const handleReset = useCallback(() => {
        resetScale(container);
    }, [container]);

    const buttonsList = [
        {
            onClick: handleZoomIn,
            message: 'Zoom in',
            buttonClass: 'zoom-in-button',
            buttonIcons: [
                {
                    className: 'zoom-in-icon',
                    icon: faPlusSquare,
                },
            ],
        },
        {
            onClick: handleZoomOut,
            message: 'Zoom out',
            buttonClass: 'zoom-out-button',
            buttonIcons: [
                {
                    className: 'zoom-out-icon',
                    icon: faMinusSquare,
                },
            ],
        },
        {
            onClick: handleReset,
            message: 'Autoscale',
            buttonClass: 'reset-button',
            buttonIcons: [
                {
                    className: 'expand-icon',
                    icon: faExpand,
                },
                {
                    className: 'maximize-icon',
                    icon: faMaximize,
                },
            ],
        },
    ];

    const renderedButtons = buttonsList.map((info) => {
        const {buttonClass, buttonIcons, message, onClick} = info;
        return (
            <MenuButton
                key={message}
                message={message}
                buttonClass={buttonClass}
                buttonIcons={buttonIcons}
                onClick={onClick}
            />
        );
    });

    return (
        <div className={`zoom-menu${show ? ' show' : ''}`}>
            <OverlaysProvider>
                {renderedButtons}
                <Hints />
            </OverlaysProvider>
        </div>
    );
};
