import React from 'react';
import {ParallelPlot} from '../../../lib/components/Visualizations/ParallelPlots/ParallelPlot';
import {ParallelPlotsComponent} from './ParallelPlotsComponent.react';
import {argsParallelCats, argTypes, configParallelCats} from '.';

export default {
    title: 'Visualizations Library/Parallel Catetories',
    args: argsParallelCats,
    argTypes,
    component: ParallelPlot,
};

export const ParallelCategoriesExample = (args) => {
    return <ParallelPlotsComponent args={args} config={configParallelCats} />;
};
