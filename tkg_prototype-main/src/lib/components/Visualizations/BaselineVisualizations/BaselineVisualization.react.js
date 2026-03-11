import React, {useState, memo} from 'react';
import {PlotlyBaseChart} from '../PlotlyBaseChart.react';
import {GraphWrapper} from '../../GraphWrapper';
import {useSize} from '../../../hooks/useSize';
import {udsToTimeline} from '.';
import {
    PREVIEW_SIZE,
    BASELINE_VISUALIZATION,
    BASE_DIMENSIONS,
} from '../../constants';
import {graphIsUnchanged, constructTimeRangeAwareUDS} from '../../../utils';

export const BaselineVisualization = memo((props) => {
    const {graph, preview, timeRange, onSubmitQuery} = props;
    const {query, config} = graph;

    const [maximized, setMaximized] = useState(false);

    const size = useSize(
        BASE_DIMENSIONS,
        {width: PREVIEW_SIZE.width, height: PREVIEW_SIZE.width},
        preview,
        maximized
    );

    const newUDS = constructTimeRangeAwareUDS(query.data, timeRange);

    const convertedData = udsToTimeline(newUDS, graph.config, size, preview);

    const graphType = graph.type;

    const toggleMaximize = () => {
        setMaximized((prev) => !prev);
    };

    let renderedGraph;
    let graphClass = '';

    switch (graphType) {
        case BASELINE_VISUALIZATION: {
            graphClass = 'simple-timeline-graph';
            renderedGraph = (
                <PlotlyBaseChart
                    graph={convertedData}
                    className="timeline-chart"
                />
            );
            break;
        }
        default: {
            // no action
        }
    }

    return (
        <div className={`baseline-visualization ${graphClass}`}>
            <GraphWrapper
                graph={graph}
                timeRange={timeRange}
                preview={preview}
                maximized={maximized}
                onSubmitQuery={onSubmitQuery}
                onMaximize={toggleMaximize}
            >
                {config &&
                    config.hasOwnProperty('yAxis') &&
                    config.hasOwnProperty('endTime') &&
                    config.hasOwnProperty('startTime') &&
                    renderedGraph}
            </GraphWrapper>
        </div>
    );
}, graphIsUnchanged);
