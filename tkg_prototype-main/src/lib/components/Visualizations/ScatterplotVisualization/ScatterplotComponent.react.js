import React, {useState, memo} from 'react';
import {scatterplotDict} from '.';
import {PlotlyBaseChart} from '../PlotlyBaseChart.react';
import {GraphWrapper} from '../../GraphWrapper';
import {useSize} from '../../../hooks/useSize';
import {PREVIEW_SIZE, UNSET, MARKERS, BASE_SIZE} from '../../constants';
import {graphIsUnchanged, constructTimeRangeAwareUDS} from '../../../utils';

import './scatterplotVisualization.css';

export const ScatterplotComponent = memo((props) => {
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

    const convertedData = scatterplotDict(newUDS, config, size);

    const className = `scatterplot-component ${config.lineStyle ? config.lineStyle : MARKERS}`;

    const toggleMaximize = () => {
        setMaximized((prev) => !prev);
    };

    return (
        <div className={className}>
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
                    config.xAxis.value !== UNSET &&
                    config.hasOwnProperty('yAxis') &&
                    config.yAxis.value !== UNSET && (
                        <PlotlyBaseChart
                            graph={convertedData}
                            className="scatterplot"
                        />
                    )}
            </GraphWrapper>
        </div>
    );
}, graphIsUnchanged);
