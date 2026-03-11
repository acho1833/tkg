import React from 'react';
import {BarchartComponent} from '../../visualizations/Barchart/BarchartComponent.react';
import {argTypes} from '../../visualizations/Barchart';
import {OPACITY, GRAYSCALE} from '../../../lib/components/constants';
import {JuxtaposedComponents} from '../JuxtaposedComponents.react';
import {BarchartFgbgComponent} from './BarchartFgbgComponent.react';
import {BACKGROUND, COMBINED, FOREGROUND} from '../constants';
import {getPreppedNodes, combineForegroundBackgroundArgs} from '..';
import {args} from '.';

import '../../assets/stories.css';

export default {
    title: 'Foreground vs Background/Bar Chart',
    component: BarchartComponent,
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
                <BarchartComponent args={updatedArgs} />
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
                component={BarchartComponent}
                args={combineForegroundBackgroundArgs(
                    args,
                    foregroundNodes,
                    backgroundNodes
                )}
            />
        );
    },
};

export const CombinedGrayscaleToggle = {
    render: (args) => {
        return (
            <BarchartFgbgComponent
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
        ...{facet: 'l:Location.category'},
    },
    render: (args) => {
        return (
            <BarchartFgbgComponent
                args={args}
                target={GRAYSCALE}
                initialValue={false}
                updatedValue={true}
            />
        );
    },
};

export const CombinedOpacityToggle = {
    render: (args) => {
        return (
            <BarchartFgbgComponent
                args={args}
                target={OPACITY}
                initialValue={1}
                updatedValue={0.25}
            />
        );
    },
};
