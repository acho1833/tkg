import React, {useState} from 'react';
import {ScatterplotComponent} from '../../visualizations/Scatterplot/ScatterplotComponent.react';
import {COMBINED} from '../constants';
import {getPreppedNodes} from '..';

export const ScatterplotFgbgComponent = (props) => {
    const {args, target, initialValue, updatedValue} = props;

    const [fgbg, setFgbg] = useState({[target]: initialValue});

    const combinedNodes = getPreppedNodes(args, COMBINED);

    const updatedArgs = {
        ...args,
        ...{
            fgbg:
                fgbg[target] === updatedValue
                    ? {[target]: fgbg[target]}
                    : undefined,
        },
        ...{data: {...args.combined, ...{nodes: combinedNodes}}},
    };

    const handleChange = () => {
        setFgbg((prev) => {
            return {
                [target]:
                    prev[target] === initialValue ? updatedValue : initialValue,
            };
        });
    };

    return (
        <>
            <div className="combined fgbg-component">
                <ScatterplotComponent args={updatedArgs} />
            </div>
            <div>
                <input
                    type="checkbox"
                    checked={fgbg[target] === updatedValue}
                    onChange={handleChange}
                />
                &nbsp;Emphasize Foreground
            </div>
        </>
    );
};
