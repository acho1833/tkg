import React from 'react';
import {TimelineComponent} from '../../visualizations/Timeline/TimelineComponent.react';
import {JuxtaposedComponents} from '../JuxtaposedComponents.react';
import {OPACITY, GRAYSCALE} from '../../../lib/components/constants';
import {FOREGROUND_BACKGROUND} from '../../../lib/components/ForegroundVsBackground/constants';
import {BACKGROUND, COMBINED, FOREGROUND} from '../constants';
import {getPreppedNodes, combineForegroundBackgroundArgs} from '..';
import {TimelineFgbgComponent} from './TimelineFgbgComponent.react';
import {args} from '.';

import '../../assets/stories.css';

export default {
    title: 'Foreground vs Background/Timeline',
    component: TimelineComponent,
    args: {
        ...args,
        size: {
            width: 800,
            height: 400,
        },
    },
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
                <TimelineComponent args={updatedArgs} />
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
                component={TimelineComponent}
                args={combineForegroundBackgroundArgs(
                    args,
                    foregroundNodes,
                    backgroundNodes
                )}
            />
        );
    },
};

export const CombinedYAxis = {
    args: {
        ...args,
        ...{yAxis: `l:Location.${[FOREGROUND_BACKGROUND]}`},
    },
    render: (args) => {
        const combinedNodes = getPreppedNodes(args, COMBINED);

        const updatedArgs = {
            ...args,
            ...{data: {...args.combined, ...{nodes: combinedNodes}}},
        };

        return (
            <div className="combined">
                <TimelineComponent args={updatedArgs} />
            </div>
        );
    },
};

export const CombinedLineColor = {
    args: {
        ...args,
        ...{lineColor: `p:Person.${[FOREGROUND_BACKGROUND]}`},
    },
    render: (args) => {
        const combinedNodes = getPreppedNodes(args, COMBINED);

        const updatedArgs = {
            ...args,
            ...{data: {...args.combined, ...{nodes: combinedNodes}}},
        };

        return (
            <div className="combined">
                <TimelineComponent args={updatedArgs} />
            </div>
        );
    },
};

export const CombinedOpacityToggle = {
    render: (args) => {
        return <TimelineFgbgComponent args={args} target={OPACITY} />;
    },
};

export const CombinedOpacityToggle2 = {
    args: {
        ...args,
        ...{yAxis: 'p:Person.FullName', lineColor: 'l:Location.name'},
    },
    render: (args) => {
        return <TimelineFgbgComponent args={args} target={OPACITY} />;
    },
};

export const CombinedOpacityToggle3 = {
    args: {
        ...args,
        ...{yAxis: 'p:Person.FullName'},
    },
    render: (args) => {
        return <TimelineFgbgComponent args={args} target={OPACITY} />;
    },
};

export const CombinedGrayscaleToggle = {
    render: (args) => {
        return <TimelineFgbgComponent args={args} target={GRAYSCALE} />;
    },
};

export const CombinedGrayscaleToggle2 = {
    args: {
        ...args,
        ...{yAxis: 'p:Person.FullName', lineColor: 'l:Location.name'},
    },
    render: (args) => {
        return <TimelineFgbgComponent args={args} target={GRAYSCALE} />;
    },
};
