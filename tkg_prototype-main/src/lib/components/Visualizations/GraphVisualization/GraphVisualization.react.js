import React, {useState, memo} from 'react';
import {GraphWrapper} from '../../GraphWrapper';
import {GraphInteractions} from '../../GraphInteractions';
import {useSize} from '../../../hooks/useSize';
import {
    DATES,
    DATE_GRANULARITY,
    PREVIEW_SIZE,
    GRAPH_TYPE,
    NODE_LINK,
    ORTHOGONAL,
    NODE_COLOR,
    NODE_SIZE,
} from '../../constants';
import {graphIsUnchanged, getConfiguredProp} from '../../../utils';
import {NodeLink} from './NodeLinkGraph';
import {Orthogonal} from './OrthogonalGraph';
import {AXIS_HEIGHT} from '.';

import './graphVisualization.css';

const defaultProps = {
    graph: {},
    dates: {
        Gathering: 'start',
        Purchase: 'date',
        Trip: 'wait_time_start',
    },
    nodeLabel: {
        Gathering: 'size',
        Person: 'FullName',
        Purchase: 'price',
        Trip: 'travel_distance_km',
        Location: 'name',
    },
    size: {width: 800, height: 500},
};

const getRenderedGraph = (
    size,
    graphType,
    refreshTrigger,
    props,
    onRefreshLayout
) => {
    let renderedGraph = undefined;

    const {width} = size;

    const height = size.height - AXIS_HEIGHT;

    switch (graphType) {
        case NODE_LINK: {
            renderedGraph = (
                <GraphInteractions
                    height={height + AXIS_HEIGHT}
                    width={width}
                    svgComponent={
                        <NodeLink {...{...props, size, refreshTrigger}} />
                    }
                    onRefreshLayout={onRefreshLayout}
                />
            );
            break;
        }
        case ORTHOGONAL: {
            renderedGraph = (
                <GraphInteractions
                    height={height + AXIS_HEIGHT}
                    width={width}
                    svgComponent={
                        <Orthogonal {...{...props, size, refreshTrigger}} />
                    }
                    onRefreshLayout={onRefreshLayout}
                />
            );
            break;
        }
    }

    return renderedGraph;
};

export const GraphVisualization = memo((props) => {
    const {tabId, graph = {}, timeRange, preview, onSubmitQuery} = props;
    const {query, config} = graph;

    const [maximized, setMaximized] = useState(false);
    const [refreshTrigger, setRefreshTrigger] = useState(1);

    const size = useSize(defaultProps.size, PREVIEW_SIZE, preview, false);
    const maximizedSize = useSize(
        defaultProps.size,
        PREVIEW_SIZE,
        preview,
        true
    );

    const dateGranularity =
        config[DATE_GRANULARITY] && config[DATE_GRANULARITY]['id'];

    const datesObj = config[DATES] || {};

    const dates = {};

    Object.keys(datesObj).forEach((key) => {
        const splitKey = key.split(':');
        dates[splitKey[1]] = datesObj[key];
    });

    const updatedProps = {
        ...defaultProps,
        ...{
            graph: query.data,
            dateGranularity,
            timeRange,
            dates,
        },
    };

    const graphType = config[GRAPH_TYPE] && config[GRAPH_TYPE]['id'];

    const nodeColor = getConfiguredProp(config, NODE_COLOR);
    const nodeSize = getConfiguredProp(config, NODE_SIZE);

    if (nodeColor) {
        updatedProps[NODE_COLOR] = nodeColor;
        updatedProps['cmin'] = 0;
    }

    if (nodeSize) {
        updatedProps[NODE_SIZE] = nodeSize;
        updatedProps['smin'] = 0;
    }

    const triggerRefresh = () => {
        setRefreshTrigger((prev) => prev * -1);
    };

    const toggleMaximize = () => {
        setMaximized((prev) => !prev);
    };

    return (
        <div className={`graph-visualization ${graphType}`}>
            <GraphWrapper
                tabId={tabId}
                graph={graph}
                timeRange={timeRange}
                preview={preview}
                onSubmitQuery={onSubmitQuery}
                onMaximize={toggleMaximize}
            >
                {config &&
                    config[DATES] &&
                    getRenderedGraph(
                        size,
                        graphType,
                        refreshTrigger,
                        updatedProps,
                        triggerRefresh
                    )}
            </GraphWrapper>
            {maximized && !preview && (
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
                        config[DATES] &&
                        getRenderedGraph(
                            maximizedSize,
                            graphType,
                            refreshTrigger,
                            updatedProps,
                            triggerRefresh
                        )}
                </GraphWrapper>
            )}
        </div>
    );
}, graphIsUnchanged);
