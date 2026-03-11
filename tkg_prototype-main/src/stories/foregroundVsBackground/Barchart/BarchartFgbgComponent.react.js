import React, {useState} from 'react';
import {BarchartComponent} from '../../visualizations/Barchart/BarchartComponent.react';
import {COMBINED} from '../constants';
import {getPreppedNodes} from '..';

export const BarchartFgbgComponent = (props) => {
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
                <BarchartComponent args={updatedArgs} />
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
