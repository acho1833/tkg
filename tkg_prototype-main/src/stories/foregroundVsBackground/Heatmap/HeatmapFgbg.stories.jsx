import React, {useState} from 'react';
import {Radio, RadioGroup} from '@blueprintjs/core';
import {HeatmapComponent} from '../../visualizations/Heatmap/HeatmapComponent.react';
import {argTypes} from '../../visualizations/Heatmap';
import {JuxtaposedComponents} from '../JuxtaposedComponents.react';
import {getColumnAndField} from '../../../lib/utils';
import {
    F,
    B_NOT_F,
    FOREGROUND_BACKGROUND,
} from '../../../lib/components/ForegroundVsBackground/constants';
import {BACKGROUND, COMBINED, FOREGROUND} from '../constants';
import {getPreppedNodes, combineForegroundBackgroundArgs} from '..';
import {HeatmapFgbgComponent} from './HeatmapFgbgComponent.react';
import {args1, args2, args3} from '.';

import '../../assets/stories.css';

export default {
    title: 'Foreground vs Background/Heatmap',
    component: HeatmapComponent,
    args: {
        ...args1,
        size: {
            width: 800,
            height: 400,
        },
    },
    argTypes,
};

export const Combined = {
    render: (args) => {
        const combinedNodes = getPreppedNodes(args, COMBINED);

        const updatedArgs = {
            ...args,
            ...{data: {...args.combined, ...{nodes: combinedNodes}}},
        };
        return (
            <div className="combined">
                <HeatmapComponent args={updatedArgs} />
            </div>
        );
    },
};

export const Juxtaposed = {
    render: (args) => {
        const foregroundNodes = getPreppedNodes(args, FOREGROUND);
        const backgroundNodes = getPreppedNodes(args, BACKGROUND);

        return (
            <JuxtaposedComponents
                component={HeatmapComponent}
                args={combineForegroundBackgroundArgs(
                    args,
                    foregroundNodes,
                    backgroundNodes
                )}
            />
        );
    },
};

export const CombinedComparisonFilter = {
    render: (args) => {
        const [emphasis, setEmphasis] = useState('none');

        const combinedNodes = getPreppedNodes(args, COMBINED);

        const handleForeground = (evt) => {
            setEmphasis(evt.target.value);
        };

        const {column, label} = getColumnAndField(args.comparisonFilter);

        const comparisonFilter =
            column && label
                ? `${column}:${label}.${FOREGROUND_BACKGROUND}`
                : '';

        const fgbg = {};

        if (emphasis !== 'none') {
            if (comparisonFilter) {
                fgbg['comparisonFilter'] = comparisonFilter;
                fgbg['comparisonValue'] = emphasis;
            }
        }

        const updatedArgs = {
            ...args,
            ...fgbg,
            ...{data: {...args.combined, ...{nodes: combinedNodes}}},
        };

        return (
            <div className="combined">
                <HeatmapComponent args={updatedArgs} />
                <RadioGroup
                    className="fgbg-radios"
                    label={`Show${
                        column && label ? ` for ${column}:${label}` : ''
                    }`}
                >
                    <div>
                        <Radio
                            label="None"
                            onChange={handleForeground}
                            value={'none'}
                            checked={emphasis === 'none'}
                        />
                        <Radio
                            label="Foreground"
                            onChange={handleForeground}
                            value={F}
                            checked={emphasis === F}
                        />
                        <Radio
                            label="Background"
                            onChange={handleForeground}
                            value={B_NOT_F}
                            checked={emphasis === B_NOT_F}
                        />
                    </div>
                </RadioGroup>
            </div>
        );
    },
};

export const CombinedSplitToggle = {
    render: (args) => {
        return <HeatmapFgbgComponent args={args} />;
    },
};

export const CombinedSplitToggle2 = {
    args: {
        ...args2,
    },
    render: (args2) => {
        return <HeatmapFgbgComponent args={args2} />;
    },
};

export const CombinedSplitToggle3 = {
    args: {
        ...args3,
    },
    render: (args3) => {
        return <HeatmapFgbgComponent args={args3} />;
    },
};
