import React, {useState, useMemo, useEffect} from 'react';
import {select} from 'd3-selection';
import {min, max, range} from 'd3-array';
import {scaleLinear} from 'd3-scale';
import {drag} from 'd3-drag';
import {forceSimulation, forceLink} from 'd3-force';
import {line, curveBasis} from 'd3-shape';
import {forceCollide} from './RectangleCollision.react';
import IntervalTree from '@flatten-js/interval-tree';
import {getLabel, getDateUsingGranularity} from '../../../../utils';
import {createEncoders, createNodeSizeEncoder} from '../..';
import {Axis} from '../../Axis';
import {AXIS_HEIGHT, forceCenter} from '..';
import {Background} from '../../Background';
import {Tooltip, createTooltipHandler} from '../../Tooltip';
import {boundaryForce} from '../../Hypergraph';

const reorder = require('reorder.js');

const handleDrag = (subject, {x, y}, constraints) => {
    subject.fy = y;
};

const dragBehavior = (selection, simulation, constraints) => {
    function dragstarted(event) {}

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

export const computeNodeOrder = (nodes, links) => {
    const graph = reorder.graph().nodes(nodes).links(links).init();
    const order = reorder.spectral_order(graph);

    return order.map((i) => nodes[i]);
};

const getSimulationData = ({
    graph,
    dates,
    width,
    height,
    leftMargin = 50,
    rightMargin = 50,
    xPadding = 15,
    yPadding = 5,
    dateGranularity,
    timeRange = [],
    nodeSize,
    linewidth,
}) => {
    const [timeStart, timeEnd] = timeRange.map((t) => t && new Date(t));

    const getDateExtent = (d) => {
        const label = getLabel(d);

        if (label in dates) {
            const date = new Date(d[dates[label]]);
            const inRange =
                (!timeStart || date >= timeStart) &&
                (!timeEnd || date <= timeEnd);
            const start = getDateUsingGranularity(
                d[dates[label]],
                dateGranularity
            );

            // can be modified later if events have unique start and end dates
            return {start, end: start, date, inRange};
        } else {
            return {date: undefined, inRange: true};
        }
    };

    const nodes = graph.nodes.map((data) => ({
        nbrs: [],
        data,
        ...getDateExtent(data),
    }));

    const links = graph.links
        .map(({source, target, ...data}) => {
            const d = {
                source: nodes[source],
                target: nodes[target],
                data,
            };

            // side effect: add the neighbors of each node to the nodes for convenience
            d.inRange = d.source.inRange || d.target.inRange;

            if (d.inRange) {
                d.source.nbrs.push(d.target);
                d.target.nbrs.push(d.source);
            }

            return d;
        }) // cut down the number of links if dates are selected
        .filter((link) => link.inRange);

    // propagate the date of nbrs to the node, if necessary
    nodes.forEach((d) => {
        const nbrsInRange = d.nbrs.filter((v) => v.inRange);

        if (d.start === undefined) {
            d.start = min(nbrsInRange, (d) => d.start);
        }
        if (d.end === undefined) {
            d.end = max(nbrsInRange, (d) => d.end);
        }

        d.inRange = d.inRange && d.start && d.end;
    });

    // remove any nodes that are not marked in range at this point
    const nodesInRange = nodes.filter((d) => d.inRange);

    // remove any links that do not connect two nodes marked as in range
    const linksInRange = links.filter(
        ({source, target}) => source.inRange && target.inRange
    );

    // create a scale that maps the nodes date to its x-coordinate in the SVG
    const xScale = scaleLinear()
        .domain([
            min(nodesInRange, (d) => d.start),
            max(nodesInRange, (d) => d.end),
        ])
        .range([
            Math.max(leftMargin, linewidth / 2 + xPadding),
            width - Math.max(rightMargin, linewidth / 2 + xPadding),
        ]);

    const tree = new IntervalTree();

    // fix the x-coordinate of the node to its date average
    nodesInRange.forEach((d, i) => {
        const x0 = xScale(d.start);
        const x1 = xScale(d.end);

        d.fx = (x0 + x1) / 2;
        d.width = Math.max(x1 - x0, linewidth - xPadding) + xPadding;

        tree.insert([d.fx - d.width / 2, d.fx + d.width / 2], d);
    });

    nodesInRange.forEach((d) => {
        d.influences = tree.search([d.fx - d.width / 2, d.fx + d.width / 2]);
    });

    // determine the x-coordinate of the link
    // based on the date ranges of the source and target
    linksInRange.forEach((d) => {
        // we could also consider events that have duration here,
        // but instead just use the start date
        d.x = Math.max(xScale(d.source.start), xScale(d.target.start));
    });

    // sample the visualization in linewidth sized steps to determine the height needed
    const step = linewidth;
    const requiredHeight =
        1.2 *
        (linewidth + yPadding) *
        max(range(0, width, step), (d) => tree.search([d, d + step]).length);

    const getNodeSize = createNodeSizeEncoder({
        nodes: nodesInRange,
        nodeSize,
        rmin: 5,
        rmax: linewidth,
        defaultNodeSize: linewidth,
    });

    const heightReScale = requiredHeight > height ? height / requiredHeight : 1;

    nodesInRange.forEach((d) => {
        d.height = heightReScale * getNodeSize(d.data);
    });

    const order = computeNodeOrder(nodesInRange, linksInRange);
    const yScale = scaleLinear()
        .domain([0, nodesInRange.length - 1])
        .range([linewidth, height - linewidth]);

    order.forEach((d, i) => {
        d.y = yScale(i);
    });

    return [nodesInRange, linksInRange, xScale, heightReScale];
};

// Need to check somehow if ONLY nodes with undefined dates are inRange
// and if so, just show a blank screen
const checkForOnlyDatelessNodes = (objects) => {
    const allMatchCriteria = objects.every(
        (object) => object.inRange === true && object.date === undefined
    );

    if (allMatchCriteria) {
        objects.length = 0; // Clear the list in-place
    }
};

const Nodes = ({
    simulation,
    nodes,
    linewidth,
    onHoverNode,
    constraints,
    getNodeColor,
    getNodeText,
}) => {
    // in theory this is not necessary any longer because the changes to getSimulationData will return empty node and link lists in this case
    // checkForOnlyDatelessNodes(nodes);

    return (
        <g
            className="nodes"
            ref={(ele) => {
                const circles = select(ele)
                    .selectAll('g')
                    // Filtering to only nodes "in range"
                    .data(nodes)
                    .join((enter) => {
                        const g = enter
                            .append('g')
                            .on('mouseover', (ev, d) => {
                                const x = Math.min(
                                    ev.offsetX, // because the node may be very long, use the mouse position in SVG coords
                                    d.x + d.width / 2
                                );

                                onHoverNode &&
                                    onHoverNode(
                                        {
                                            x,
                                            y: d.y,
                                            offset: d.height / 2,
                                        },
                                        d
                                    );
                            })
                            .call(dragBehavior, simulation, constraints);

                        g.append('rect');
                        g.append('text');

                        return g;
                    });

                circles
                    .select('rect')
                    .attr('x', (d) => -d.width / 2)
                    .attr('y', (d) => -d.height / 2)
                    .attr('width', (d) => d.width)
                    .attr('height', (d) => d.height)
                    .attr('rx', (d) => d.height / 2)
                    .style('stroke', getNodeColor)
                    .style('fill', getNodeColor);

                circles
                    .select('text')
                    .style('font-size', (d) => 0.75 * d.height)
                    .style('fill', 'black')
                    .text(getNodeText);

                simulation.on('tick.nodes', () => {
                    circles.attr(
                        'transform',
                        (d) => `translate(${d.x || 0},${d.y})`
                    );
                });
            }}
        />
    );
};

const Links = ({simulation, links}) => {
    const path = line().curve(curveBasis);

    return (
        <g
            className="links"
            ref={(ele) => {
                const lines = select(ele)
                    .selectAll('path')
                    .data(links)
                    .join('path');

                simulation.on('tick.links', () => {
                    lines.attr('d', (d) => {
                        const dy = d.source.y - d.target.y;
                        return path([
                            [d.x, d.source.y],
                            [
                                d.x + Math.sqrt(Math.abs(dy)),
                                (d.source.y + d.target.y) / 2,
                            ],
                            [d.x, d.target.y],
                        ]);
                    });
                });
            }}
        />
    );
};

export const Orthogonal = ({
    graph,
    dates,
    dateGranularity,
    timeRange,
    size,
    linewidth = 15,
    padding = 5,
    refreshTrigger,
    nodeSize,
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
        nodeSize,
    });

    const [nodes, links, xScale, heightReScale] = useMemo(
        () =>
            getSimulationData({
                graph,
                dates,
                width,
                height,
                yPadding: padding,
                dateGranularity,
                timeRange,
                nodeSize,
                linewidth,
            }),
        [strGraph, linewidth, padding, width, height]
    );

    useEffect(() => {
        const createRepelForce = (forceNodes, strength = 100.0) => {
            function repelForce(alpha) {
                for (let u of forceNodes) {
                    for (let v of u.influences) {
                        const dy = u.y - v.y;
                        u.vy +=
                            (Math.sign(dy) * strength * alpha) /
                            Math.max(1, Math.abs(dy));
                    }
                }
            }

            return repelForce;
        };

        // setup forces
        simulation
            .nodes(nodes)
            .force(
                'link',
                forceLink(links)
                    .strength(
                        ({source, target}) =>
                            0.5 *
                            (1 / source.nbrs.length + 1 / target.nbrs.length)
                    )
                    .distance(2 * heightReScale * linewidth + padding)
            )
            .force('repel', createRepelForce(nodes, 100 * heightReScale))
            .force(
                'collide',
                forceCollide(width, height, heightReScale * padding)
            )
            .force('center', forceCenter(undefined, height / 2))
            .force('bound', boundaryForce(width, height, padding));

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
        linewidth,
        ...rest,
    };

    let renderedComponent = undefined;

    if (simulation) {
        renderedComponent = (
            <svg
                className="orthogonal"
                width={width}
                height={height + AXIS_HEIGHT}
                style={{border: '1px solid black'}}
            >
                <Background
                    width={width}
                    height={height}
                    onHover={handleNodeHover}
                />
                <Nodes
                    {...props}
                    getNodeColor={getNodeColor}
                    getNodeText={getNodeText}
                    onHoverNode={handleNodeHover}
                />
                <Links {...props} />
                <Axis
                    id="orthogonal-axis"
                    width={width}
                    scale={xScale}
                    dates
                    transform={`translate(0,${height})`}
                />
                {tooltip && (
                    <Tooltip
                        width={width}
                        height={height + AXIS_HEIGHT}
                        {...tooltip}
                    />
                )}
            </svg>
        );
    }

    return <React.Fragment>{renderedComponent}</React.Fragment>;
};

// https://observablehq.com/@roblallier/rectangle-collision-force
