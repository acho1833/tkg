import React from 'react';
import {HierarchyGraphComponent} from '../../visualizations/HierarchyGraph/HierarchyGraphComponent.react';
import {HierarchyGraphFgbgComponent} from './HierarchyGraphFgbgComponent.react';
import {COMBINED, JUXTAPOSED} from '../constants';
import {SUNBURST, ICICLE, TREEMAP} from '../../../lib/components/constants';
import {args, argTypes, combinedArgs} from '.';

import '../../assets/stories.css';

export default {
    title: 'Foreground vs Background/Hierarchy Graphs',
    component: HierarchyGraphComponent,
    args: {
        ...args,
        size: {
            width: 400,
            height: 400,
        },
    },
    argTypes,
};

export const SunburstCombined = {
    args: {...args, ...combinedArgs},
    render: (args) => {
        return (
            <HierarchyGraphFgbgComponent
                args={args}
                layout={COMBINED}
                type={SUNBURST}
            />
        );
    },
};

export const SunburstJuxtaposed = {
    render: (args) => {
        return (
            <HierarchyGraphFgbgComponent
                args={args}
                layout={JUXTAPOSED}
                type={SUNBURST}
            />
        );
    },
};

export const IcicleCombined = {
    args: {...args, ...combinedArgs},
    render: (args) => {
        return (
            <HierarchyGraphFgbgComponent
                args={args}
                layout={COMBINED}
                type={ICICLE}
            />
        );
    },
};

export const IcicleJuxtaposed = {
    render: (args) => {
        return (
            <HierarchyGraphFgbgComponent
                args={args}
                layout={JUXTAPOSED}
                type={ICICLE}
            />
        );
    },
};

export const TreemapCombined = {
    args: {...args, ...combinedArgs},
    render: (args) => {
        return (
            <HierarchyGraphFgbgComponent
                args={args}
                layout={COMBINED}
                type={TREEMAP}
            />
        );
    },
};

export const TreemapJuxtaposed = {
    render: (args) => {
        return (
            <HierarchyGraphFgbgComponent
                args={args}
                layout={JUXTAPOSED}
                type={TREEMAP}
            />
        );
    },
};
