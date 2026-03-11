import React from 'react';
import {HeatmapComponent} from './HeatmapComponent.react';
import {args, argTypes} from '.';

import '../../../lib/components/Visualizations/visualizations.css';

export default {
    title: 'Visualizations Library/Heatmap',
    args,
    argTypes,
    component: HeatmapComponent,
};

export const DefaultHeatmap = (args) => {
    return <HeatmapComponent args={args} />;
};
