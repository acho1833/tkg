import React, {useState} from 'react';
import {PanAndZoom} from './PanAndZoom';
import {ZoomMenu} from './ZoomMenu';
import {RefreshLayout} from './RefreshLayout';

import './graphInteractions.css';

export const GraphInteractions = (props) => {
    const {height, width, svgComponent, onRefreshLayout} = props;

    const [showMenu, setShowMenu] = useState(false);
    const [container, setContainer] = useState();

    const handleShowMenu = (show) => {
        setShowMenu(show);
    };

    const handleContainer = (el) => {
        setContainer(el);
    };

    return (
        <div
            className="graph-interactions"
            onMouseEnter={() => {
                handleShowMenu(true);
            }}
            onMouseLeave={() => {
                handleShowMenu(false);
            }}
        >
            <PanAndZoom height={height} width={width} onRef={handleContainer}>
                {svgComponent}
            </PanAndZoom>
            <ZoomMenu show={showMenu} container={container} />
            {onRefreshLayout && (
                <RefreshLayout show={showMenu} onClick={onRefreshLayout} />
            )}
        </div>
    );
};
