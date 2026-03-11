import React from 'react';
import {ParallelPlot} from '../../../lib/components/Visualizations/ParallelPlots/ParallelPlot';
import {parallelDict} from '../../../lib/components/Visualizations/ParallelPlots';
import {constructTimeRangeAwareUDS} from '../../../lib/utils';
import {FOREGROUND_BACKGROUND} from '../../../lib/components/ForegroundVsBackground/constants';
import {updateOrdering, maybeAddOrdering} from '..';

export const ParallelPlotsComponent = (props) => {
    const {args, config} = props;
    const {data} = args;

    const {
        ordering_0,
        ordering_0_granularity,
        ordering_1,
        ordering_1_granularity,
        ordering_2,
        ordering_2_granularity,
        timeRange,
        color,
        foregroundBackground,
        background,
        foreground,
    } = args;

    const ordering = [];

    maybeAddOrdering(ordering, 0, foregroundBackground, FOREGROUND_BACKGROUND);
    updateOrdering(ordering, ordering_0, ordering_0_granularity);

    maybeAddOrdering(ordering, 1, foregroundBackground, FOREGROUND_BACKGROUND);
    updateOrdering(ordering, ordering_1, ordering_1_granularity);

    maybeAddOrdering(ordering, 2, foregroundBackground, FOREGROUND_BACKGROUND);
    updateOrdering(ordering, ordering_2, ordering_2_granularity);

    maybeAddOrdering(ordering, 3, foregroundBackground, FOREGROUND_BACKGROUND);

    const updatedConfig = {
        ...config,
        ...{
            ordering,
            color: {
                id: color,
                value: color,
            },
            background,
            foreground,
        },
    };

    const newUDS = constructTimeRangeAwareUDS(data, timeRange);

    const convertedData = parallelDict(
        newUDS,
        updatedConfig,
        {height: 400},
        false
    );

    return (
        <div className="parallel-plots-component plotly-component">
            <ParallelPlot graph={convertedData} />
        </div>
    );
};
