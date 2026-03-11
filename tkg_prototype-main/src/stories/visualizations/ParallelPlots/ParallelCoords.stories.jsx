import React from 'react';
import {ParallelPlot} from '../../../lib/components/Visualizations/ParallelPlots/ParallelPlot';
import {ParallelPlotsComponent} from './ParallelPlotsComponent.react';
import {argsParallelCoords, argTypes, configParallelCoords} from '.';

export default {
    title: 'Visualizations Library/Parallel Coordinates',
    args: argsParallelCoords,
    argTypes,
    component: ParallelPlot,
};

export const ParallelCoordinatesExample = (args) => {
    return <ParallelPlotsComponent args={args} config={configParallelCoords} />;
};
