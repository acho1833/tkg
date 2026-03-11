import React from 'react';
import {ParallelPlotsComponent} from '../../visualizations/ParallelPlots/ParallelPlotsComponent.react';
import {ParallelPlotsFgbgComponent} from './ParallelPlotsFgbgComponent.react';
import {COMBINED, JUXTAPOSED} from '../constants';
import {
    argsParallelCats,
    argTypes,
    combinedCatsArgs,
    configParallelCats,
} from '.';

import '../../assets/stories.css';

export default {
    title: 'Foreground vs Background/Parallel Categories',
    component: ParallelPlotsComponent,
    args: {
        size: {
            width: 800,
            height: 400,
        },
    },
    argTypes,
};

export const ParallelCategoriesCombined = {
    args: {...argsParallelCats, ...combinedCatsArgs},
    render: (args) => {
        return (
            <ParallelPlotsFgbgComponent
                args={args}
                layout={COMBINED}
                config={configParallelCats}
            />
        );
    },
};

export const ParallelCategoriesJuxtaposed = {
    args: argsParallelCats,
    render: (args) => {
        return (
            <ParallelPlotsFgbgComponent
                args={args}
                layout={JUXTAPOSED}
                config={configParallelCats}
            />
        );
    },
};
