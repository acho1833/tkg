import React from 'react';

export const Background = ({width, height, onHover}) => {
    return (
        <rect
            style={{fillOpacity: 0}}
            width={width}
            height={height}
            onMouseOver={() => onHover && onHover()}
        />
    );
};
