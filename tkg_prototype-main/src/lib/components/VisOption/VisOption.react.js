import React from 'react';

import './visOption.css';

export const VisOption = (props) => {
    const {label, className = '', children} = props;

    return (
        <div
            className={`visualization-option${className ? ` ${className}` : ''}`}
        >
            {label && <div className="option-label">{label}:</div>}
            {children}
        </div>
    );
};
