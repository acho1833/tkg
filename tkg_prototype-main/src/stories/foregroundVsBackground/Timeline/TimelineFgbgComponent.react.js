import React, {useState} from 'react';
import {TimelineComponent} from '../../visualizations/Timeline/TimelineComponent.react';
import {COMBINED} from '../constants';
import {getPreppedNodes} from '..';

export const TimelineFgbgComponent = (props) => {
    const {args, target} = props;

    const [fgbg, setFgbg] = useState(false);

    const combinedNodes = getPreppedNodes(args, COMBINED);

    const updatedArgs = {
        ...args,
        ...{
            fgbg: {
                [target]: fgbg,
            },
        },
        ...{data: {...args.combined, ...{nodes: combinedNodes}}},
    };

    const handleChange = () => {
        setFgbg((prev) => !prev);
    };

    return (
        <>
            <div className="combined">
                <TimelineComponent args={updatedArgs} />
            </div>
            <div>
                <input type="checkbox" checked={fgbg} onChange={handleChange} />
                &nbsp;Emphasize Foreground
            </div>
        </>
    );
};
