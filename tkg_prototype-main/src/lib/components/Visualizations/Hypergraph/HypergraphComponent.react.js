import React, {useState, memo} from 'react';
import {Hypergraph, InteractiveStoryline} from './Hypergraph.react';
import {UpSet} from './UpSet';
import {GraphWrapper} from '../../GraphWrapper';
import {GraphInteractions} from '../../GraphInteractions';
import {useSize} from '../../../hooks/useSize';
import {
    X_AXIS,
    GRAPH_TYPE,
    DATE_GRANULARITY,
    PREVIEW_SIZE,
    NODE_COLOR,
    NODE_LABEL,
    STORYLINE,
    STRAIGHTLINE,
    BASE_SIZE,
} from '../../constants';
import {graphIsUnchanged, getConfiguredProp} from '../../../utils';

import './hypergraph.css';

const COLORS = {
    Person: 'rgb(236,181,201)',
    Trip: 'rgb(247,151,103)',
    Gathering: 'rgb(255,196,84)',
    Location: 'rgb(76,142,218)',
};

const defaultProps = {
    hypergraph: undefined,
    linewidth: 3,
    collapse: true,
    projection: {date: 'trip.wait_time_start'},
    lineColor: (d) => COLORS[d._label],
};

const getRenderedGraph = (
    size,
    dimensions,
    graphType,
    refreshTrigger,
    props,
    maximized = false,
    onRefreshLayout,
    onSetDimensions
) => {
    let renderedGraph = undefined;

    const {width, height} = size;

    switch (graphType) {
        case STORYLINE: {
            renderedGraph = (
                <GraphInteractions
                    height={height}
                    width={width}
                    svgComponent={
                        <Hypergraph {...{...props, size, refreshTrigger}} />
                    }
                    onRefreshLayout={onRefreshLayout}
                ></GraphInteractions>
            );
            break;
        }
        case STRAIGHTLINE: {
            if (maximized) {
                delete size.width;
            }
            renderedGraph = (
                <GraphInteractions
                    height={height}
                    width={
                        dimensions.width !== undefined
                            ? dimensions.width
                            : width
                    }
                    svgComponent={
                        <UpSet {...{...props, size, onSetDimensions}} />
                    }
                ></GraphInteractions>
            );
            break;
        }
        default: {
            console.warn('unexpected graph type', graphType);
        }
    }

    return renderedGraph;
};

export const HypergraphComponent = memo((props) => {
    const {tabId, graph, preview, timeRange, onSubmitQuery} = props;
    const {query, config} = graph;

    const [maximized, setMaximized] = useState(false);
    const [refreshTrigger, setRefreshTrigger] = useState(1);
    const [dimensions, setDimensions] = useState({
        height: undefined,
        width: undefined,
    });

    const graphType = config[GRAPH_TYPE] && config[GRAPH_TYPE]['id'];

    const storylineSize = useSize(
        {width: 800, height: BASE_SIZE},
        PREVIEW_SIZE,
        preview,
        false
    );

    const straightlineSize = useSize(
        {height: BASE_SIZE},
        PREVIEW_SIZE,
        preview,
        maximized
    );

    const maximizedSize = useSize(
        {height: BASE_SIZE},
        PREVIEW_SIZE,
        preview,
        true
    );

    const size = graphType === STORYLINE ? storylineSize : straightlineSize;

    const dateGranularity =
        config[X_AXIS] &&
        config[X_AXIS][0] &&
        config[X_AXIS][0][DATE_GRANULARITY] &&
        config[X_AXIS][0][DATE_GRANULARITY]['id'];

    let date =
        config[X_AXIS] &&
        config[X_AXIS][0] &&
        config[X_AXIS][0]['value'] &&
        config[X_AXIS][0]['value']['id'];

    if (date) {
        const nodeParts = date.split(':');
        if (nodeParts.length > 1) {
            const dateParts = nodeParts[1].split('.');
            if (dateParts.length > 1) {
                date = `${nodeParts[0]}.${dateParts[1]}`;
            }
        }
    }

    const nodeColor = getConfiguredProp(config, NODE_COLOR);

    const nodeLabelsObj = config[NODE_LABEL] || {};

    const nodeLabel = {};

    Object.keys(nodeLabelsObj).forEach((key) => {
        const splitKey = key.split(':');
        nodeLabel[splitKey[1]] = nodeLabelsObj[key];
    });

    const projection = {date};

    const hypergraph = query.data;

    const updatedProps = {
        ...defaultProps,
        ...{
            hypergraph,
            timeRange,
            dateGranularity,
            projection,
            nodeColor,
            nodeLabel,
        },
    };

    const handleDimensions = (newHeight, newWidth) => {
        setDimensions({height: newHeight, width: newWidth});
    };

    const triggerRefresh = () => {
        setRefreshTrigger((prev) => prev * -1);
    };

    const toggleMaximize = () => {
        setMaximized((prev) => !prev);
    };

    return (
        <div className={`hypergraph-component ${graphType}`}>
            <GraphWrapper
                tabId={tabId}
                graph={graph}
                timeRange={timeRange}
                preview={preview}
                onSubmitQuery={onSubmitQuery}
                onMaximize={toggleMaximize}
            >
                {date && (
                    <InteractiveStoryline>
                        {getRenderedGraph(
                            size,
                            dimensions,
                            graphType,
                            refreshTrigger,
                            updatedProps,
                            maximized,
                            triggerRefresh,
                            handleDimensions
                        )}
                    </InteractiveStoryline>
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
                    {date && (
                        <InteractiveStoryline>
                            {getRenderedGraph(
                                maximizedSize,
                                dimensions,
                                graphType,
                                refreshTrigger,
                                updatedProps,
                                maximized,
                                triggerRefresh,
                                handleDimensions
                            )}
                        </InteractiveStoryline>
                    )}
                </GraphWrapper>
            )}
        </div>
    );
}, graphIsUnchanged);
