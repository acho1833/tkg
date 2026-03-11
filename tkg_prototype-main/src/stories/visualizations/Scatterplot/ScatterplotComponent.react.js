import React from 'react';
import {PlotlyBaseChart} from '../../../lib/components/Visualizations/PlotlyBaseChart.react';
import {scatterplotDict} from '../../../lib/components/Visualizations/ScatterplotVisualization';
import {constructTimeRangeAwareUDS} from '../../../lib/utils';
import {
    X_AXIS,
    Y_AXIS,
    LINE_COLOR,
    SCATTERPLOT,
    LINES,
} from '../../../lib/components/constants';
import {getConfigItem, SIZE} from '..';
import {config} from '.';

import '../../../lib/components/Visualizations/visualizations.css';

export const ScatterplotComponent = (props) => {
    const {args} = props;
    const {
        data,
        timeRange,
        xAxis,
        yAxis,
        xAxis__granularity,
        yAxis__granularity,
        lineColor,
        lineStyle,
        fgbg,
    } = args;

    const updatedConfig = {
        ...config,
        ...{
            xAxis: getConfigItem(config, X_AXIS, xAxis, xAxis__granularity),
            yAxis: getConfigItem(config, Y_AXIS, yAxis, yAxis__granularity),
            lineColor: getConfigItem(config, LINE_COLOR, lineColor),
            lineStyle,
        },
    };

    const newUDS = constructTimeRangeAwareUDS(data, timeRange);

    const convertedData = scatterplotDict(newUDS, updatedConfig, SIZE, fgbg);

    return (
        <div
            className={`scatterplot-component graph-container${
                lineStyle === LINES ? ` ${LINES}` : ''
            }`}
        >
            <PlotlyBaseChart className={SCATTERPLOT} graph={convertedData} />
        </div>
    );
};
