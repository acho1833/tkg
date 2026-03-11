import React from 'react';
import {PlotlyBaseChart} from '../../../lib/components/Visualizations/PlotlyBaseChart.react';
import {udsToHeatmap} from '../../../lib/components/Visualizations/FacetVisualizations';
import {constructTimeRangeAwareUDS} from '../../../lib/utils';
import {
    X_AXIS,
    Y_AXIS,
    AGG_BY,
    COMPARISON_FILTER,
    SCATTER_DOTS_COLOR,
} from '../../../lib/components/constants';
import {getConfigItem, SIZE} from '..';
import {config} from '.';

export const HeatmapComponent = (props) => {
    const {args, fgbg} = props;

    const {
        xAxis,
        xAxis__granularity,
        yAxis,
        yAxis__granularity,
        timeRange,
        aggHow,
        aggBy,
        scatterDotsColor,
        scatterDotsColor__granularity,
        comparisonFilter,
        comparisonFilter__granularity,
        comparison,
        comparisonValue,
        data,
    } = args;

    const scatterDotsColorItem = getConfigItem(
        config,
        SCATTER_DOTS_COLOR,
        scatterDotsColor,
        scatterDotsColor__granularity
    );

    const updatedConfig = {
        ...config,
        ...{
            xAxis: getConfigItem(config, X_AXIS, xAxis, xAxis__granularity),
            yAxis: getConfigItem(config, Y_AXIS, yAxis, yAxis__granularity),
            scatterDotsColor: scatterDotsColorItem,
            comparisonFilter: getConfigItem(
                config,
                COMPARISON_FILTER,
                comparisonFilter,
                comparisonFilter__granularity
            ),
            aggHow,
            aggBy: getConfigItem(config, AGG_BY, aggBy),
            comparison: {
                id: comparison,
                value: comparison,
            },
            comparisonValue: {
                column: comparisonValue,
                field: comparisonValue,
                id: comparisonValue,
                value: comparisonValue,
            },
        },
    };

    const newUDS = constructTimeRangeAwareUDS(data, timeRange);
    const convertedData = udsToHeatmap(newUDS, updatedConfig, fgbg);

    convertedData.layout.width = SIZE.width;
    convertedData.layout.height = SIZE.height;

    return (
        <div className="heatmap-component graph-container">
            <PlotlyBaseChart
                className="heatmap-scatterplot"
                graph={convertedData}
            />
        </div>
    );
};
