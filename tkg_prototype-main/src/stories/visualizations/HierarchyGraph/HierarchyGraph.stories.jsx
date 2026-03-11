import React from 'react';
import {HierarchyGraph} from '../../../lib/components/Visualizations/HierarchyVisualization/HierarchyGraph';
import {HierarchyGraphComponent} from './HierarchyGraphComponent.react';
import {SUNBURST, ICICLE, TREEMAP} from '../../../lib/components/constants';
import {args, argTypes} from '.';

export default {
    title: 'Visualizations Library/Hierarchy Graphs',
    args,
    argTypes,
    component: HierarchyGraph,
};

export const ExampleSunburst = (args) => {
    return <HierarchyGraphComponent args={args} type={SUNBURST} />;
};

export const ExampleIcicle = (args) => {
    return <HierarchyGraphComponent args={args} type={ICICLE} />;
};

export const ExampleTreemap = (args) => {
    return <HierarchyGraphComponent args={args} type={TREEMAP} />;
};
