import React, {useState, useEffect, useMemo} from 'react';
import {min, max, sum, extent, bisectLeft} from 'd3-array';
import {scaleLinear, scaleTime} from 'd3-scale';
import {PREVIEW_SIZE} from '../../../constants';
import {createEncoders, computeNodeOrder, createGetDate} from '../..';
import {Tooltip, createTooltipHandler} from '../../Tooltip';

import './UpSet.css';
import '../Nonlinear-axis.css';

const Edges = ({
    hyperEdges,
    dateGranularity,
    cellSize,
    yScale,
    radius,
    nodeColor,
    selectedEntities,
    selectedEvents,
    onClickEvent,
    onHoverEntity,
}) => {
    selectedEvents = new Set(selectedEvents);
    selectedEntities = new Set(selectedEntities);

    const dy = radius + 1.5;

    const getIds = (list) => list.map((d) => d.data._id);

    const numSelected = (nodes) =>
        sum(nodes, (d) => selectedEntities.has(d.data._id));

    const [ymin, ymax] = yScale.range();

    return (
        <g className={`edges ${selectedEntities.size > 0 ? 'selected' : ''}`}>
            {hyperEdges.map((d, i) => {
                const {date, nodes, x, columns, _id} = d;
                const y1 = min(nodes, (d) => (d.visible ? d.y : undefined));
                const y2 = max(nodes, (d) => (d.visible ? d.y : undefined));

                return (
                    <g
                        key={_id}
                        className={`${numSelected(d.nodes) > 0 ? 'selected' : ''} ${selectedEvents.has(_id) ? 'tooltip' : ''}`}
                        onClick={(ev) =>
                            onClickEvent && onClickEvent(ev, d, getIds(d.nodes))
                        }
                    >
                        {dateGranularity && (
                            <g
                                className={`granularity ${d.granularCumsum % 2 === 0 ? 'even' : 'odd'}`}
                            >
                                <rect
                                    x={x - cellSize / 2}
                                    y={ymin - cellSize / 2}
                                    width={cellSize}
                                    height={ymax - ymin + cellSize}
                                />
                                <text
                                    transform={`translate(${x - cellSize / 2}, ${ymax + cellSize / 2 + 2}) rotate(35)`}
                                    dx="4"
                                >
                                    {(i === 0 ||
                                        d.granularCumsum !=
                                            hyperEdges[i - 1].granularCumsum) &&
                                        d.dateGranularString}
                                </text>
                            </g>
                        )}
                        <rect
                            className="extent"
                            x={x - dy}
                            y={y1 - dy}
                            width={2 * dy}
                            height={y2 - y1 + 2 * dy}
                            style={{rx: radius}}
                        />
                        <g>
                            {nodes
                                .filter((d) => d.visible)
                                .map((d, i) => (
                                    <circle
                                        key={i}
                                        style={{fill: nodeColor(d)}}
                                        cx={x}
                                        cy={d.y}
                                        r={radius}
                                        onMouseOver={() =>
                                            onHoverEntity &&
                                            onHoverEntity(
                                                {
                                                    x: x,
                                                    y: d.y,
                                                    offset: radius,
                                                },
                                                d
                                            )
                                        }
                                    />
                                ))}
                        </g>
                    </g>
                );
            })}
        </g>
    );
};

const Nodes = ({
    hyperNodes,
    dateGranularity,
    yScale,
    linewidth,
    nodeColor,
    nodeText,
    selectedEntities,
    onClickEntity,
}) => {
    selectedEntities = new Set(selectedEntities);

    const height = yScale(1) - yScale(0);

    return (
        <g
            className={`nodes ${selectedEntities.size > 0 ? 'selected' : ''}`}
            style={{fontSize: Math.min(height - 2, 14)}}
        >
            {hyperNodes.map((d, i) => {
                const classes = [
                    i % 2 === 0 ? 'even' : 'odd',
                    selectedEntities.has(d.data._id) ? 'selected' : '',
                ].join(' ');

                d.edges.sort((a, b) => a.x - b.x);

                const [tmin, tmax] = extent(d.edges, (d) => d.x);

                return (
                    <g
                        key={i}
                        className={classes}
                        onClick={(ev) => onClickEntity(ev, d.data)}
                    >
                        <text x={tmin} y={d.y} dx={-3 - height / 2}>
                            {nodeText(d)}
                        </text>
                        <g
                            style={{
                                strokeWidth: linewidth,
                                stroke: nodeColor(d),
                            }}
                        >
                            <g className="overline">
                                {d.edges.map(
                                    (e, i) =>
                                        i > 0 &&
                                        d.edges[i - 1].dateGranular ===
                                            e.dateGranular && (
                                            <line
                                                key={i}
                                                x1={d.edges[i - 1].x}
                                                x2={e.x}
                                                y1={d.y}
                                                y2={d.y}
                                            />
                                        )
                                )}
                            </g>
                            <line
                                className={
                                    dateGranularity === undefined
                                        ? 'overline'
                                        : 'underline'
                                }
                                x1={tmin}
                                x2={tmax}
                                y1={d.y}
                                y2={d.y}
                            />
                        </g>
                    </g>
                );
            })}
        </g>
    );
};

const Background = ({width, height, onClickEvent, onHover}) => {
    return (
        <rect
            className="background"
            width={width}
            height={height}
            onClick={(ev) => onClickEvent(ev, {}, [])}
            onMouseOver={() => onHover && onHover()}
        />
    );
};

export const NonlinearTimeAxis = ({
    dates,
    scale,
    y = 0,
    dx = 0,
    tickSize = 4,
}) => {
    // assumes scale maps the position (index) of the date to a SVG coordinate
    // assumes dates are sorted

    const tScale = scaleTime()
        .nice()
        .domain(extent(dates))
        .range(scale.range());

    const ticks = tScale.ticks();
    const formatter = tScale.tickFormat();

    let lastLoc = -1;
    let dy = 12;
    let bump = 1;

    return (
        <g className="nonlinear-axis">
            <line x1={scale(0)} x2={scale(dates.length)} y1={y} y2={y} />
            <g>
                {ticks.map((t, i) => {
                    const loc = bisectLeft(dates, t);
                    // prevent multiple ticks from being smooshed into the same location (pick the first one)
                    // also, if the tick is being placed right next to the previous one, bump it down by a bit

                    if (loc > lastLoc) {
                        lastLoc = loc;
                        bump = 1 - bump;

                        return (
                            t < dates[dates.length - 1] && (
                                <g
                                    key={i}
                                    transform={`translate(${scale(loc) + dx}, ${y + tickSize})`}
                                >
                                    <line y1={-tickSize} y2={dy * bump} />
                                    <text dy={dy * bump}>{formatter(t)}</text>
                                </g>
                            )
                        );
                    }
                })}
            </g>
        </g>
    );
};

export const UpSet = (props) => {
    const {
        hypergraph,
        projection,
        collapse,
        timeRange = [],
        dateGranularity,
        size = {},
        cellSize = 15,
        linewidth = 4,
        marginTop = 10,
        marginBottom = 35,
        marginLeft = 130,
        marginRight = 30,
        nodeColor,
        nodeText,
        onSetDimensions,
        ...rest
    } = props;

    // sizing
    let {width, height} = size;

    const {hyperNodes, hyperEdges} = useMemo(() => {
        const {nodes, columns, data, num_entities} = hypergraph;
        const [dateColIdx, getDate] = createGetDate(projection.date, columns);

        let hyperNodes = nodes.map((data, y) => ({
            data,
            y,
            edges: [],
        }));

        const [timeStart, timeEnd] = timeRange.map((t) => t && new Date(t));

        const uniqueEdges = {};

        const hyperEdges = data
            .map((nodes, _id) => {
                nodes = nodes.map((j) => hyperNodes[j]);

                let edgeData = {_id};
                if (collapse) {
                    _id = nodes[dateColIdx].data._id;
                    edgeData = nodes[dateColIdx];
                }

                const data = uniqueEdges[_id] || {
                    _id,
                    data: edgeData,
                    nodes: {},
                    ...getDate(nodes, dateGranularity),
                    granularCumsum: 0,
                };

                // copy nodes into edge
                nodes.forEach((d, i) => {
                    if (!collapse || i !== dateColIdx) {
                        data.nodes[d.data._id] = d;
                    }
                });

                if (!(_id in uniqueEdges)) {
                    uniqueEdges[_id] = data;
                    return data;
                }
            })
            .filter(
                (d) =>
                    d !== undefined &&
                    (!timeStart || timeStart <= d.date) &&
                    (!timeEnd || d.date <= timeEnd)
            );

        // add edge to node's list of edges and mark if node is visible
        hyperEdges.forEach((e) => {
            e.nodes = Object.values(e.nodes);
            e.nodes.forEach((d) => {
                d.edges.push(e);
                d.visible = d.edges.length > 0;
            });
        });

        const nodeOrder = props.nodeOrder || computeNodeOrder(hyperEdges);
        nodeOrder.forEach((v, y) => (v.y = y));

        // sort hyper edges newest to oldest
        hyperEdges.sort((a, b) => a.date - b.date);

        // if using date granularity, re-order edges based on date granularity bins
        // ideally this is a stable sort that will also preserve the previous date ordering within bin
        if (dateGranularity) {
            hyperEdges.sort((a, b) => a.dateGranular - b.dateGranular);
        }

        // sort nodes after hyper edges have been linked
        hyperNodes = hyperNodes
            .filter((d) => d.visible)
            .sort((a, b) => a.y - b.y);

        return {hyperNodes, hyperEdges};
    }, [
        JSON.stringify(hypergraph),
        collapse,
        dateGranularity,
        JSON.stringify(timeRange), // for some reason this needed to be stringified to get the memoization to work
    ]);

    // auto-sizing
    if (height === undefined) {
        height = cellSize * hyperNodes.length + marginTop + marginBottom;
    }
    // scaling down (if necessary)
    const adjustedCellSize = Math.min(
        cellSize,
        (height - marginTop - marginBottom) / hyperNodes.length
    );

    if (width === undefined) {
        width = adjustedCellSize * hyperEdges.length + marginLeft + marginRight;
        width = Math.max(width, PREVIEW_SIZE.width);
    }

    useEffect(() => {
        if (onSetDimensions) {
            onSetDimensions(height, width);
        }
    }, [height, width]);

    const xScale = scaleLinear()
        .domain([0.5, hyperEdges.length - 1.5])
        .range([marginLeft, marginLeft + adjustedCellSize * hyperEdges.length]);

    // determine x-coordinate of hyper edges
    hyperEdges.forEach((d, i) => {
        d.x = xScale(i);
        if (i > 0) {
            const {granularCumsum, dateGranular} = hyperEdges[i - 1];
            d.granularCumsum =
                granularCumsum + (d.dateGranular !== dateGranular);
        }
    });

    const yScale = scaleLinear()
        .domain([0, hyperNodes.length - 1])
        .range([
            height - marginBottom - adjustedCellSize * hyperNodes.length,
            height - marginBottom,
        ]);

    // determine y-coordinate of hyper nodes
    hyperNodes.forEach((d, i) => (d.y = yScale(i)));

    const adjustedLinewidth = linewidth * (adjustedCellSize / cellSize);
    const radius = 1.5 * adjustedLinewidth;

    const {getNodeColor, getNodeText} = createEncoders({
        nodes: hyperNodes,
        nodeColor,
        nodeText,
        defaultNodeColor: 'darkgray',
        ...props,
    });

    const childProps = {
        hyperNodes,
        hyperEdges,
        dateGranularity,
        xScale,
        yScale,
        radius,
        cellSize: adjustedCellSize,
        linewidth: adjustedLinewidth,
        nodeText: getNodeText,
        nodeColor: getNodeColor,
    };

    const [tooltip, setTooltip] = useState();

    const handleNodeHover = createTooltipHandler({
        updateTooltip: setTooltip,
        getTitle: getNodeText,
    });

    return (
        <svg className="hypergraph-upset" style={{width, height}}>
            <Background
                {...{width, height}}
                {...rest}
                onHover={handleNodeHover}
            />
            <Edges {...childProps} {...rest} onHoverEntity={handleNodeHover} />
            <Nodes {...childProps} {...rest} />
            {dateGranularity === undefined && (
                <NonlinearTimeAxis
                    dates={hyperEdges.map((d) => d.date)}
                    scale={xScale}
                    y={height - marginBottom + cellSize / 2}
                    dx={-cellSize / 2}
                />
            )}
            {tooltip && <Tooltip {...tooltip} width={width} height={height} />}
        </svg>
    );
};
