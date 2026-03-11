import React from 'react';
import {PlotlyBaseChart} from '../../../lib/components/Visualizations/PlotlyBaseChart.react';
import {barDict} from '../../../lib/components/Visualizations/BarCharts';
import {constructTimeRangeAwareUDS} from '../../../lib/utils';
import {X_AXIS, Y_AXIS, FACET} from '../../../lib/components/constants';
import {getConfigItem, SIZE} from '..';
import {config} from '.';

export const BarchartComponent = (props) => {
    const {args} = props;

    const {
        timeRange,
        xAxis,
        xAxis__granularity,
        yAxis,
        yAxis__granularity,
        facet,
        data,
        fgbg,
    } = args;

    const updatedConfig = {
        ...config,
        ...{
            xAxis: getConfigItem(config, X_AXIS, xAxis, xAxis__granularity),
            yAxis: getConfigItem(config, Y_AXIS, yAxis, yAxis__granularity),
            facet: getConfigItem(config, FACET, facet),
        },
    };

    const newUDS = constructTimeRangeAwareUDS(data, timeRange);
    const barchartData = barDict(newUDS, updatedConfig, SIZE, fgbg);

    return (
        <div className="barchart-component graph-container">
            <PlotlyBaseChart graph={barchartData} {...args} />
        </div>
    );
};
