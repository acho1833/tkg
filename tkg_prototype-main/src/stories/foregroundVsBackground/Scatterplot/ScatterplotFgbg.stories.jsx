import React from 'react';
import {ScatterplotComponent} from '../../visualizations/Scatterplot/ScatterplotComponent.react';
import {ScatterplotFgbgComponent} from './ScatterplotFgbgComponent.react';
import {argTypes} from '../../visualizations/Scatterplot';
import {JuxtaposedComponents} from '../JuxtaposedComponents.react';
import {
    OPACITY,
    FOREGROUND_SIZE,
    GRAYSCALE,
} from '../../../lib/components/constants';
import {FOREGROUND_BACKGROUND} from '../../../lib/components/ForegroundVsBackground/constants';
import {BACKGROUND, COMBINED, FOREGROUND} from '../constants';
import {getPreppedNodes, combineForegroundBackgroundArgs} from '..';
import {args} from '.';

import '../../assets/stories.css';

export default {
    title: 'Foreground vs Background/Scatterplot',
    component: ScatterplotComponent,
    args: {
        ...args,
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
                <ScatterplotComponent args={updatedArgs} />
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
                component={ScatterplotComponent}
                args={combineForegroundBackgroundArgs(
                    args,
                    foregroundNodes,
                    backgroundNodes
                )}
            />
        );
    },
};

export const CombinedLineColor = {
    args: {
        ...args,
        ...{lineColor: `p:Person.${FOREGROUND_BACKGROUND}`},
    },
    render: (args) => {
        const combinedNodes = getPreppedNodes(args, COMBINED);

        const updatedArgs = {
            ...args,
            ...{data: {...args.combined, ...{nodes: combinedNodes}}},
        };
        return (
            <div className="combined">
                <ScatterplotComponent args={updatedArgs} />
            </div>
        );
    },
};

export const CombinedGrayscaleToggle = {
    render: (args) => {
        return (
            <ScatterplotFgbgComponent
                args={args}
                target={GRAYSCALE}
                initialValue={false}
                updatedValue={true}
            />
        );
    },
};

export const CombinedGrayscaleToggle2 = {
    args: {
        ...args,
        ...{lineColor: 'l:Location.category'},
    },
    render: (args) => {
        return (
            <ScatterplotFgbgComponent
                args={args}
                target={GRAYSCALE}
                initialValue={false}
                updatedValue={true}
            />
        );
    },
};

const OPACITY_VALUE = 0.25;

export const CombinedOpacityToggle = {
    args: {
        ...args,
    },
    render: (args) => {
        return (
            <ScatterplotFgbgComponent
                args={args}
                target={OPACITY}
                initialValue={1}
                updatedValue={OPACITY_VALUE}
            />
        );
    },
};

export const CombinedOpacityToggle2 = {
    args: {
        ...args,
        ...{lineColor: 'l:Location.category'},
    },
    render: (args) => {
        return (
            <ScatterplotFgbgComponent
                args={args}
                target={OPACITY}
                initialValue={1}
                updatedValue={OPACITY_VALUE}
            />
        );
    },
};

export const CombinedSizeToggle = {
    args: {
        ...args,
    },
    render: (args) => {
        return (
            <ScatterplotFgbgComponent
                args={args}
                target={FOREGROUND_SIZE}
                initialValue={false}
                updatedValue={true}
            />
        );
    },
};

export const CombinedSizeToggle2 = {
    args: {
        ...args,
        ...{lineColor: 'l:Location.category'},
    },
    render: (args) => {
        return (
            <ScatterplotFgbgComponent
                args={args}
                target={FOREGROUND_SIZE}
                initialValue={false}
                updatedValue={true}
            />
        );
    },
};
