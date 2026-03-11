import React, {useState, memo} from 'react';
import {parallelDict} from '.';
import {ParallelPlot} from './ParallelPlot';
import {GraphWrapper} from '../../GraphWrapper';
import {useSize} from '../../../hooks/useSize';
import {PREVIEW_SIZE, GRAPH_TYPE} from '../../constants';
import {graphIsUnchanged, constructTimeRangeAwareUDS} from '../../../utils';

export const ParallelPlotComponent = memo((props) => {
    const {tabId, graph, preview, timeRange, onSubmitQuery} = props;
    const {query, config} = graph;

    const [maximized, setMaximized] = useState(false);

    const size = useSize(
        undefined,
        {width: PREVIEW_SIZE.width, height: PREVIEW_SIZE.width},
        preview,
        maximized
    );

    const graphType = config[GRAPH_TYPE] && config[GRAPH_TYPE]['id'];

    const newUDS = constructTimeRangeAwareUDS(query.data, timeRange);

    const convertedData = parallelDict(newUDS, config, size, preview);

    const toggleMaximize = () => {
        setMaximized((prev) => !prev);
    };

    return (
        <div className={`parallel-plot ${graphType}`}>
            <GraphWrapper
                tabId={tabId}
                graph={graph}
                timeRange={timeRange}
                maximized={maximized}
                preview={preview}
                onSubmitQuery={onSubmitQuery}
                onMaximize={toggleMaximize}
            >
                {config &&
                    config.hasOwnProperty('ordering') &&
                    !config.ordering.every(
                        (obj) => Object.keys(obj).length === 0
                    ) && <ParallelPlot graph={convertedData} />}
            </GraphWrapper>
        </div>
    );
}, graphIsUnchanged);
