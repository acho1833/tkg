import React, {useState, useMemo, useEffect} from 'react';
import {select} from 'd3-selection';
import {mean, extent} from 'd3-array';
import {scaleLinear} from 'd3-scale';
import {drag} from 'd3-drag';
import {
    forceSimulation,
    forceLink,
    forceManyBody,
    forceCollide,
} from 'd3-force';
import {Background} from '../../Background';
import {Axis} from '../../Axis';
import {Tooltip, createTooltipHandler} from '../../Tooltip';
import {
    getLabel,
    getDateUsingGranularity,
    getDateUsingGranularityString,
} from '../../../../utils';
import {AXIS_HEIGHT, forceCenter} from '..';
import {createEncoders, createNodeSizeEncoder} from '../..';

const handleDrag = (subject, {y}) => {
    subject.fy = y;
};

const dragBehavior = (selection, simulation, constraints) => {
    function dragstarted() {}

    function dragged(event) {
        simulation.alphaTarget(0.3).restart();
        handleDrag(event.subject, event, constraints);
    }

    function dragended(event) {
        simulation.alphaTarget(0);
        handleDrag(event.subject, {}, constraints);
    }

    selection.call(
        drag().on('start', dragstarted).on('drag', dragged).on('end', dragended)
    );
};

const nodeRadiusRatio = 60;

const getDate = (d, timeStart, timeEnd, dateGranularity, dates) => {
    const label = getLabel(d);

    if (label in dates) {
        const date = new Date(d[dates[label]]);
        const inRange =
            (!timeStart || date >= timeStart) && (!timeEnd || date <= timeEnd);
        return {
            date,
            dateGranular: getDateUsingGranularity(date, dateGranularity),
            dateGranularString: getDateUsingGranularityString(
                date,
                dateGranularity
            ),
            inRange,
        };
    }

    return {date: undefined, inRange: true};
};

const getSimulationData = ({
    graph,
    dates,
    width,
    leftMargin = 50,
    rightMargin = 50,
    height,
    dateGranularity,
    timeRange,
}) => {
    const [timeStart, timeEnd] = timeRange.map((t) => t && new Date(t));

    const nodes = graph.nodes.slice(0, graph.num_entities).map((data) => ({
        nbrs: [],
        ...getDate(data, timeStart, timeEnd, dateGranularity, dates),
        data,
    }));

    const links = graph.links
        .map(({source, target, ...data}) => ({
            source,
            target,
            data,
        }))
        // cut down the number of links if dates are selected
        .filter(
            (link) =>
                nodes[link.source].inRange === true &&
                nodes[link.target].inRange === true
        );

    // positioning
    const nodeRadius = width / nodeRadiusRatio;

    // only the subset of nodes we care about because of time
    const tmpNodes = nodes.filter((node) => node.inRange === true);

    // create a scale that maps the nodes date to its x-coordinate in the SVG
    const xScale = scaleLinear()
        .domain(extent(tmpNodes, (d) => d.date))
        .range([
            Math.max(leftMargin, nodeRadius),
            width - Math.max(rightMargin, nodeRadius),
        ]);

    // fix the x-coordinate of the node to its date
    // editted for time considerations
    nodes.forEach((d) => {
        // add time check
        const isInTimeRange = tmpNodes.some((item) => item === d);
        if (isInTimeRange && d.date) {
            d.fx = xScale(d.date);
        } else {
            d.fx = 0;
        }

        d.r = nodeRadius;
    });

    // add the neighbors of each node to the nodes for convenience
    links.forEach(({source, target}) => {
        nodes[source].nbrs.push(nodes[target]);
        nodes[target].nbrs.push(nodes[source]);
    });

    // set the x-coordinate of nodes without dates to the mean of their neighbors x-coordinates
    // edited for time considerations
    nodes.forEach((d) => {
        if (d.date === undefined) {
            d.fx = mean(d.nbrs, (d) => xScale(d.date));
        }
    });

    return [nodes, links, nodeRadius, xScale];
};

const Nodes = ({
    simulation,
    nodes,
    onClickNode,
    onHoverNode,
    constraints,
    getNodeText,
    getNodeColor,
}) => {
    return (
        <g
            className="nodes"
            ref={(ele) => {
                const circles = select(ele)
                    .selectAll('g')
                    .data(
                        // Filtering to only nodes "in range"
                        Object.values(
                            nodes.filter((node) => node.inRange === true)
                        )
                    )
                    .join((enter) => {
                        const g = enter
                            .append('g')
                            .on('click', onClickNode)
                            .call(dragBehavior, simulation, constraints);

                        g.append('circle');
                        g.append('text');

                        return g;
                    })
                    .on(
                        'mouseover',
                        (ev, d) =>
                            onHoverNode &&
                            onHoverNode({x: d.x, y: d.y, offset: d.r}, d)
                    );

                circles
                    .on('click', onClickNode)
                    .select('circle')
                    .attr('r', (d) => d.r)
                    .style('fill', getNodeColor);

                circles
                    .select('text')
                    .style('font-size', (d) => d.r / 1.5)
                    .style('fill', 'black')
                    .text(getNodeText);

                simulation.on('tick.nodes', () => {
                    circles.attr(
                        'transform',
                        (d) => `translate(${d.x},${d.y})`
                    );
                });
            }}
        />
    );
};

const Links = ({simulation, links}) => {
    return (
        <g
            className="links"
            ref={(ele) => {
                const lines = select(ele)
                    .selectAll('line')
                    .data(Object.values(links))
                    .join('line');

                simulation.on('tick.links', () => {
                    lines.attr('x1', (d) => d.source.x);
                    lines.attr('y1', (d) => d.source.y);
                    lines.attr('x2', (d) => d.target.x);
                    lines.attr('y2', (d) => d.target.y);
                });
            }}
        />
    );
};

export const NodeLink = ({
    graph,
    dates,
    dateGranularity,
    timeRange,
    size,
    refreshTrigger,
    ...rest
}) => {
    // sizing
    const {width} = size;

    const height = size.height - AXIS_HEIGHT;

    // force simulation
    const [simulation] = useState(forceSimulation());

    useEffect(() => {
        simulation.alpha(1).restart();
    }, [refreshTrigger]);

    const strGraph = JSON.stringify({
        graph,
        timeRange,
        dates,
        dateGranularity,
    });

    const [nodes, links, nodeRadius, xScale] = useMemo(() => {
        return getSimulationData({
            graph,
            dates,
            width,
            height,
            dateGranularity,
            timeRange,
        });
    }, [strGraph, width, height]);

    const getNodeSize = createNodeSizeEncoder({
        nodes,
        ...rest,
        rmax: width / nodeRadiusRatio,
        defaultNodeSize: width / nodeRadiusRatio,
    });

    nodes.forEach((d) => {
        d.r = getNodeSize(d.data);
    });

    // update the simulation forces
    // when the nodes or edges change
    function boundNode(d) {
        const {x, y, r} = d;
        d.x = Math.max(r, Math.min(width - r, x));
        d.y = Math.max(r, Math.min(height - r, y));
    }

    useEffect(() => {
        // setup forces
        simulation
            .nodes(nodes)
            .force('link', forceLink(links).distance(nodeRadius * 3))
            .force(
                'charge',
                forceManyBody()
                    .strength(-nodeRadius * nodeRadius * 3)
                    .distanceMax(Math.max(width, height) / 2)
            )
            .force(
                'collide',
                forceCollide().radius((d) => d.r + 3)
            )
            .force('center', forceCenter(undefined, height / 2))
            .force('bound', () => simulation.nodes().forEach(boundNode));

        simulation.alpha(1).restart();
    }, [nodes, links]);

    const [tooltip, setTooltip] = useState();

    const {getNodeText, getNodeColor} = createEncoders({nodes, ...rest});

    const handleNodeHover = createTooltipHandler({
        updateTooltip: setTooltip,
        getTitle: getNodeText,
    });

    // rendering
    const props = {
        simulation,
        nodes,
        links,
        nodeRadius,
        getNodeText,
        getNodeColor,
        ...rest,
    };

    let renderedComponent;

    if (simulation) {
        renderedComponent = (
            <svg
                className="node-link"
                style={{
                    width,
                    height: height + AXIS_HEIGHT,
                    border: '1px solid black',
                }}
            >
                <Background
                    width={width}
                    height={height}
                    onHover={handleNodeHover}
                />
                <Links {...props} />
                <Nodes {...props} onHoverNode={handleNodeHover} />
                <Axis
                    id="node-link-axis"
                    width={width}
                    scale={xScale}
                    dates={dateGranularity === undefined}
                    transform={`translate(0,${height})`}
                />
                {tooltip && (
                    <Tooltip
                        {...tooltip}
                        width={width}
                        height={height + AXIS_HEIGHT}
                    />
                )}
            </svg>
        );
    }

    return <React.Fragment>{renderedComponent}</React.Fragment>;
};
