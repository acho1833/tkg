import React, {useEffect, useRef} from 'react';
import 'svg-pan-zoom-container';

export const PanAndZoom = (props) => {
    const {height, width, onRef, children} = props;

    const ref = useRef(null);

    useEffect(() => {
        if (onRef && ref.current) {
            onRef(ref.current);
        }
    }, [ref.current]);

    return (
        <div
            ref={(el) => {
                ref.current = el;
            }}
            className="pan-and-zoom"
            data-zoom-on-wheel="zoom-amount: 0.01; min-scale: 0.3; max-scale: 20;"
            data-pan-on-drag="modifier: Control;"
            style={{
                maxHeight: height ? `${height}px` : '80vh',
                maxWidth: width ? `${width}px` : '80vw',
            }}
        >
            {children}
        </div>
    );
};
