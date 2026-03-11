import React from 'react';
import {PlotlyBaseChart} from '../../../lib/components/Visualizations/PlotlyBaseChart.react';
import {udsToTimeline} from '../../../lib/components/Visualizations/BaselineVisualizations';
import {constructTimeRangeAwareUDS} from '../../../lib/utils';
import {
    START_TIME,
    END_TIME,
    Y_AXIS,
    LINE_COLOR,
} from '../../../lib/components/constants';
import {getConfigItem, SIZE} from '..';
import {config} from '.';

export const TimelineComponent = (props) => {
    const {args} = props;

    const {data, timeRange, startTime, endTime, yAxis, lineColor, size, fgbg} =
        args;

    const updatedConfig = {
        ...config,
        ...{
            startTime: getConfigItem(config, START_TIME, startTime),
            endTime: getConfigItem(config, END_TIME, endTime),
            yAxis: getConfigItem(config, Y_AXIS, yAxis),
            lineColor: getConfigItem(config, LINE_COLOR, lineColor),
        },
    };

    const newUDS = constructTimeRangeAwareUDS(data, timeRange);
    const convertedData = udsToTimeline(
        newUDS,
        updatedConfig,
        size || SIZE,
        false,
        fgbg
    );

    return (
        <div className="timeline-component graph-container">
            <PlotlyBaseChart graph={convertedData} />
        </div>
    );
};
