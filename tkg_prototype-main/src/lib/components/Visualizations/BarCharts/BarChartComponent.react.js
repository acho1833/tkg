import React, {useState, memo} from 'react';
import {PlotlyBaseChart} from '../PlotlyBaseChart.react';
import {barDict} from '.';
import {GraphWrapper} from '../../GraphWrapper';
import {useSize} from '../../../hooks/useSize';
import {PREVIEW_SIZE, UNSET, BASE_SIZE} from '../../constants';
import {graphIsUnchanged, constructTimeRangeAwareUDS} from '../../../utils';

export const BarChartComponent = memo((props) => {
    const {tabId, graph, preview, timeRange, onSubmitQuery} = props;
    const {query, config} = graph;

    const [maximized, setMaximized] = useState(false);

    const size = useSize(
        {height: BASE_SIZE, width: 800},
        {width: PREVIEW_SIZE.width, height: PREVIEW_SIZE.width},
        preview,
        maximized
    );

    const newUDS = constructTimeRangeAwareUDS(query.data, timeRange);

    const convertedData = barDict(newUDS, config, size);

    const toggleMaximize = () => {
        setMaximized((prev) => !prev);
    };

    return (
        <div className="bar-chart-component">
            <GraphWrapper
                tabId={tabId}
                graph={graph}
                timeRange={timeRange}
                preview={preview}
                maximized={maximized}
                onSubmitQuery={onSubmitQuery}
                onMaximize={toggleMaximize}
            >
                {config &&
                    config.hasOwnProperty('xAxis') &&
                    config.xAxis.value !== UNSET && (
                        <PlotlyBaseChart
                            graph={convertedData}
                            className="bar-chart"
                        />
                    )}
            </GraphWrapper>
        </div>
    );
}, graphIsUnchanged);
