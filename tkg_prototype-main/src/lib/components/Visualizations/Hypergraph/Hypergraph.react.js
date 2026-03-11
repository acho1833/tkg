import React, {cloneElement, useState, useMemo, useEffect} from 'react';

import {select} from 'd3-selection';
import {max, sum, extent, mean} from 'd3-array';
import {scaleLinear} from 'd3-scale';
import {forceSimulation, forceLink, forceManyBody} from 'd3-force';
import {line, curveMonotoneX} from 'd3-shape';

import IntervalTree from '@flatten-js/interval-tree';
import {forceCollide} from './RectangleCollision.react';
import {createGetDate, createEncoders} from '..';
import {NonlinearTimeAxis} from './UpSet/UpSet.react';
import {dragBehavior, boundaryForceRectangle} from '.';
import {Tooltip, createTooltipHandler} from '../Tooltip';

import './Nonlinear-axis.css';

const reorder = require('reorder.js');

const sortByMaybeGranularDate = (a, b) => {
    // handle the case with no date granularity or break the tie when the granular date is the same
    // when there is no date granularity, this will act like a tie because undefined === undefined
    if (a.dateGranular === b.dateGranular) {
        return a.date - b.date;
    }

    return a.dateGranular - b.dateGranular;
};

const createLinksFromLines = (lines) => {
    const linksObj = {};
    for (let l of lines) {
        for (let i = 1; i < l.edges.length; i++) {
            const source = l.edges[i - 1];
            const target = l.edges[i];
            const _id = `${source._id},${target._id}`;

            if (!(_id in linksObj)) {
                linksObj[_id] = {
                    _id,
                    source,
                    target,
                    lines: [l],
                };
            } else {
                linksObj[_id].lines.push(l);
            }
        }
    }

    return Object.values(linksObj).sort((a, b) =>
        sortByMaybeGranularDate(a.source, b.source)
    );
};

const createNodesAndLinksFromLines = (edges, lines) => {
    edges.forEach((d) => {
        d.bundle = d.lines.map((d) => d.data._id).join(',');
    });

    const links = createLinksFromLines(lines);
    const nodes = [];

    const createParent = (child) => {
        child.parent = {
            children: [child],
        };

        nodes.push(child.parent);

        return child.parent;
    };

    for (let {source, target} of links) {
        if (source.parent === undefined) {
            createParent(source);
        }

        if (target.parent === undefined && source.bundle === target.bundle) {
            target.parent = source.parent;
            target.parent.children.push(target);
        } else if (target.parent === undefined) {
            createParent(target);
        }
    }

    // isolated nodes need to be added, these are detected by checking edges
    // that have no parent at this point
    edges.forEach((v) => {
        if (v.parent === undefined) {
            createParent(v);
        }
    });

    const parentLinks = links
        .map(({source, target, ...rest}) => ({
            source: source.parent,
            target: target.parent,
            ...rest,
        }))
        .filter((d) => d.source !== d.target);

    nodes.forEach((v) => {
        v.children.sort((a, b) => a.x - b.x);

        const start = v.children[0];
        const end = v.children[v.children.length - 1];

        const x1 = (v.x1 = start.x - start.width / 2);
        const x2 = (v.x2 = end.x + end.width / 2);
        v.fx = v.x = (x1 + x2) / 2;
        v.width = x2 - x1;
        v.height = start.height;
    });

    return [nodes, parentLinks];
};

const findInfluences = (nodes) => {
    // determine extent of node

    const tree = new IntervalTree();

    nodes.forEach((v) => {
        tree.insert([v.x1, v.x2], v);
    });

    // based on overlapping extent, determine influence
    nodes.forEach((v) => {
        v.influences = tree.search([v.x1, v.x2]).filter((d) => v !== d);
    });
};

const createForceModel = ({
    hyperEdges,
    lines,
    dummyWidth,
    linewidth,
    spacing,
}) => {
    const [forceNodes, forceLinks] = createNodesAndLinksFromLines(
        hyperEdges,
        lines
    );

    // add dummy nodes
    [...forceLinks].forEach((d, i) => {
        const dx = d.target.x1 - d.source.x2;

        if (dx >= dummyWidth - 1) {
            const leftChild = d.source.children[d.source.children.length - 1];
            const rightChild = d.target.children[0];

            // we could just use d.lines but this ensures the ordering respects the
            // ordering of hte leftChild
            const lines = leftChild.lines.filter(
                (e) => d.lines.indexOf(e) !== -1
            );

            const dy = {};
            const height = (lines.length + 1) * (spacing * linewidth);

            lines.forEach((l, j) => {
                dy[l.data._id] =
                    j * (linewidth * spacing) -
                    ((lines.length - 1) / 2) * linewidth * spacing;
            });

            const leftDummyChild = {
                ...leftChild,
                height,
                dy,
                x: d.source.x2 + 2 * leftChild.width,
                isDummy: true,
            };

            const rightDummyChild = {
                ...leftChild,
                height,
                dy,
                x: d.target.x1 - 2 * rightChild.width,
                isDummy: true,
            };

            d.lines.forEach(({edges}) => {
                edges.push(leftDummyChild);
                edges.push(rightDummyChild);
            });

            const x1 = leftDummyChild.x;
            const x2 = rightDummyChild.x;
            const x = (x1 + x2) / 2;

            const dummy = {
                children: [leftDummyChild, rightDummyChild],
                _id: `dummy-${i}`,
                x,
                x1,
                x2,
                fx: x,
                width: x2 - x1,
                height: leftDummyChild.height,
            };

            forceNodes.push(dummy);
            hyperEdges.push(leftDummyChild);
            hyperEdges.push(rightDummyChild);

            rightDummyChild.parent = leftDummyChild.parent = dummy;

            forceLinks.push({
                ...d,
                source: dummy,
                target: d.target,
            });

            d.target = dummy;
        }
    });

    // re-sort the lines which had dummies added to them
    lines.forEach(({edges}) => {
        edges.sort((a, b) => a.x - b.x);
    });

    findInfluences(forceNodes);

    calculateInitialPosition(forceNodes, forceLinks);

    return {forceNodes, forceLinks};
};

const calculateInitialPosition = (forceNodes, forceLinks, padding = 5) => {
    // use reorder.js to determine a node ordering

    // compute initial position
    const graph = reorder.graph().nodes(forceNodes).links(forceLinks).init();
    const order = reorder.spectral_order(graph).map((i) => forceNodes[i]);

    for (const v of order) {
        const dy = max(v.influences, (d) => d.y + d.height / 2) || 0;
        v.y = padding + v.height / 2 + dy;
    }
};

const getSimulationData = ({
    collapse,
    nodes,
    data,
    columns,
    projection,
    dateGranularity,
    width,
    height,
    linewidth,
    spacing,
    padding,
    marginLeft,
    marginRight,
    timeRange = [undefined, undefined],
}) => {
    // nodes in the force simulation are events from the data
    // they are boxes that route the storylines

    const [dateColIdx, getDate] = createGetDate(projection.date, columns);

    let lines = nodes.map((data) => {
        const edges = [];
        edges._id = data._id;
        return {data, edges};
    });

    const uniqueEdges = {};

    const [timeStart, timeEnd] = timeRange.map((d) => new Date(d));

    const hyperEdges = data
        .map((nbrs, i) => {
            let _id = `e_${i}`;
            let edgeData = {_id};

            nbrs = nbrs.map((i) => lines[i]);

            if (collapse) {
                _id = nbrs[dateColIdx].data._id;
                edgeData = nodes[dateColIdx];
            }

            const data = uniqueEdges[_id] || {
                _id,
                ...getDate(nbrs, dateGranularity),
                data: edgeData,
                edges: [],
                lines: {},
                dy: {},
                width: linewidth * spacing * 2,
                height: linewidth * spacing * (nbrs.length + 1),
            };

            if (data.date < timeStart || data.date > timeEnd) {
                return;
            }

            // copy nodes into edge
            nbrs.forEach((d, i) => {
                if (!collapse || i !== dateColIdx) {
                    data.lines[d.data._id] = d;
                }
            });

            if (!(_id in uniqueEdges)) {
                uniqueEdges[_id] = data;
                return data;
            }
        })
        .filter((d) => d !== undefined)
        .sort(sortByMaybeGranularDate);

    hyperEdges.forEach((e) => {
        e.lines = Object.values(e.lines).sort((a, b) => {
            // determines order of storyline within hyper edge based on _id
            return a.data._id.localeCompare(b.data._id);
        });
        e.height = linewidth * spacing * (e.lines.length + 1);
    });

    const xScale = scaleLinear()
        .domain([-0.5, hyperEdges.length - 0.5])
        .range([marginLeft, width - marginRight]);

    hyperEdges.forEach((e, i) => {
        e.x = e.fx = xScale(i);

        let j = 0;
        for (const l of e.lines) {
            l.edges.push(e);
            e.dy[l.data._id] =
                linewidth * spacing * (0.5 + j++) -
                (e.height - linewidth * spacing) / 2;
        }
    });

    // nodes that are being collapsed away should be filtered here
    lines = lines.filter((d) => d.edges.length > 0);

    // dummy width should be 3 units
    // This allows dummy of width 1 to be created with 1 unit of space on each side of it
    const dummyWidth = 6 * linewidth * spacing;

    // construct force model
    const {forceNodes, forceLinks} = createForceModel({
        hyperEdges,
        lines,
        dummyWidth,
        linewidth,
        spacing,
    });

    return [hyperEdges, lines, forceNodes, forceLinks, xScale];
};

const Background = ({width, height, onClickEvent, onHover}) => (
    <rect
        className="background"
        width={width}
        height={height}
        onClick={(ev) => onClickEvent && onClickEvent(ev, null, [])}
        onMouseOver={() => onHover && onHover()}
    />
);

const Nodes = ({
    simulation,
    nodes,
    linewidth,
    spacing,
    constraints,
    onClickEvent,
    selectedEntities = [],
}) => {
    selectedEntities = new Set(selectedEntities);

    return (
        <g
            className="nodes"
            ref={(ele) => {
                const parent = select(ele);

                parent.classed('selected', selectedEntities.size > 0);

                const events = parent
                    .selectAll('g')
                    .data(
                        nodes
                        // .filter(d => !d.isDummy)
                    )
                    .join((enter) => {
                        const g = enter
                            .append('g')
                            .call(dragBehavior, simulation, constraints);

                        g.append('rect');
                        g.append('text');

                        return g;
                    });

                events
                    .classed('dummy', (d) => d.isDummy)
                    .classed('selected', (d) =>
                        sum(d.lines, ({data}) => selectedEntities.has(data._id))
                    )
                    .on(
                        'click',
                        (ev, d) =>
                            onClickEvent &&
                            onClickEvent(
                                ev,
                                d,
                                d.lines.map(({data}) => data._id)
                            )
                    );

                events
                    .select('rect')
                    .attr('rx', linewidth * spacing)
                    .attr('ry', linewidth * spacing)
                    .attr('x', (d) => -d.width / 2)
                    .attr('y', (d) => -d.height / 2)
                    .attr('width', (d) => d.width)
                    .attr('height', (d) => d.height);

                simulation.on('tick.nodes', () => {
                    events.attr(
                        'transform',
                        (d) =>
                            `translate(${d.x},${(d.parent && d.parent.y) || 0})`
                    );
                });
            }}
        />
    );
};

const Lines = ({
    simulation,
    nodes,
    lines,
    spacing,
    linewidth,
    selectedEntities = [],
    onClickEntity,
    onHoverEntity,
    getNodeColor,
    getNodeText,
}) => {
    selectedEntities = new Set(selectedEntities);

    const linesData = lines.map((line) =>
        line.edges.map((edge) => ({line, edge}))
    );

    const getX = (d) => d.edge.x || 0;
    const getY = (d) =>
        d.edge.parent && d.edge.parent.y
            ? d.edge.parent.y + d.edge.dy[d.line.data._id]
            : 0;

    const makePathDatum = line().x(getX).y(getY).curve(curveMonotoneX);

    return (
        <g
            className="lines"
            ref={(ele) => {
                const parent = select(ele);

                parent.classed('selected', selectedEntities.size > 0);

                const groups = parent
                    .selectAll('g')
                    .data(linesData)
                    .join((enter) => {
                        const g = enter.append('g');

                        g.append('text');
                        g.append('path');

                        return g;
                    });

                groups
                    .classed('selected', (d) =>
                        selectedEntities.has(d[0].line.data._id)
                    )
                    .on(
                        'click',
                        (ev, d) =>
                            onClickEntity && onClickEntity(ev, d[0].line.data)
                    );

                const paths = groups
                    .select('path')
                    .style('stroke', (d) => getNodeColor(d[0].line))
                    .style('stroke-width', linewidth);

                const labels = groups
                    .select('text')
                    .style('font-size', 2 * linewidth + spacing)
                    .attr('dx', -(linewidth + 2))
                    .text((d) => getNodeText(d[0].line));

                const circles = groups
                    .selectAll('circle')
                    .data((d) => d)
                    .join('circle')
                    .attr('r', linewidth + spacing / 3)
                    .style(
                        'fill',
                        (d) => d.line && d.line.data && getNodeColor(d.line)
                    )
                    .classed('dummy', (d) => d.edge.isDummy)
                    .on(
                        'mouseover',
                        (ev, d) =>
                            onHoverEntity &&
                            onHoverEntity(
                                {
                                    x: getX(d),
                                    y: getY(d),
                                    offset: linewidth + spacing / 3,
                                },
                                d.line
                            )
                    );

                simulation.on('tick.lines', () => {
                    labels
                        .attr('x', (d) => getX(d[0]))
                        .attr('y', (d) => getY(d[0]));

                    circles.attr('cx', getX).attr('cy', getY);

                    paths.attr('d', makePathDatum);
                });
            }}
        />
    );
};

const Parents = ({simulation, nodes}) => {
    return (
        <g
            className="parents"
            ref={(ele) => {
                const rects = select(ele)
                    .selectAll('rect')
                    .data(nodes)
                    .join('rect')
                    .on('click', (ev, d) => console.log(d));

                const updatePosition = () => {
                    rects
                        .attr('x', (d) => d.x1)
                        .attr('y', (d) => d.y - d.height / 2)
                        .attr('width', (d) => d.width)
                        .attr('height', (d) => d.height);
                };

                updatePosition();

                simulation.on('tick.parents', updatePosition);
            }}
        />
    );
};

const GranularTimeAxis = ({nodes, height, width, marginTop}) => {
    let odd = true;
    return (
        <g className="date-granularity">
            {nodes.map((d, i) => {
                const newSection =
                    i === 0 || d.dateGranular !== nodes[i - 1].dateGranular;

                if (newSection) {
                    odd = !odd;
                }

                return (
                    <g
                        className={odd ? 'odd' : undefined}
                        transform={`translate(${d.x - width / 2}, 0)`}
                    >
                        <rect
                            key={i}
                            y={marginTop}
                            width={width}
                            height={height}
                        />
                        {newSection && (
                            <text
                                dy={2}
                                transform={`translate(10, ${height + marginTop}) rotate(35)`}
                            >
                                {d.dateGranularString}
                            </text>
                        )}
                    </g>
                );
            })}
        </g>
    );
};

export const Hypergraph = (props) => {
    const {
        hypergraph,
        collapse,
        projection,
        dateGranularity,
        size,
        marginLeft = 100,
        marginRight = 5,
        marginTop = 5,
        marginBottom = 40,
        linewidth = 3,
        spacing = 3,
        padding = 5,
        timeRange,
        refreshTrigger,
        debug,
        ...rest
    } = props;

    // sizing
    const {width, height} = size;

    // force simulation
    const [simulation] = useState(forceSimulation());

    useEffect(() => {
        simulation.alpha(1).restart();
    }, [refreshTrigger]);

    const strGraph = JSON.stringify({
        hypergraph,
        projection,
        dateGranularity,
        timeRange,
    });

    const [nodes, lines, forceNodes, forceLinks, xScale] = useMemo(
        () =>
            getSimulationData({
                ...hypergraph,
                collapse,
                projection,
                dateGranularity,
                width,
                height,
                linewidth,
                marginLeft,
                marginRight,
                marginBottom,
                marginTop,
                spacing,
                padding,
                timeRange,
            }),
        [strGraph, width, height, linewidth, spacing, padding, collapse]
    );

    const boundary = boundaryForceRectangle(
        marginLeft,
        width - marginRight,
        marginTop,
        height - marginBottom
    );

    useEffect(() => {
        const createRepelForce = (strength = 100.0) => {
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
            .nodes(forceNodes)
            .force(
                'link',
                forceLink(forceLinks)
                    .strength((d) => Math.sqrt(d.lines.length))
                    .distance(({source, target}) => target.x1 - source.x2)
            )
            .force('repel', createRepelForce())
            .force('collide', forceCollide(width, height, padding))
            .force('boundary', boundary);

        simulation.alpha(1).restart();
    }, [forceNodes, forceLinks, width, height, padding]);

    // rendering
    const childProps = {
        simulation,
        nodes,
        lines,
        linewidth,
        spacing,
        ...rest,
    };

    const datesForAxis = nodes
        .filter((d) => !d.isDummy)
        .map((d) => d.date)
        .sort((a, b) => a - b);

    const {getNodeColor, getNodeText} = createEncoders({
        ...childProps,
        defaultNodeColor: 'darkgray',
        nodes: lines,
    });
    const [tooltip, setTooltip] = useState();

    const handleNodeHover = createTooltipHandler({
        updateTooltip: setTooltip,
        getTitle: getNodeText,
    });

    return (
        <React.Fragment>
            {simulation && (
                <svg
                    className="hypergraph-storyline"
                    width={width}
                    height={height}
                >
                    <Background
                        {...size}
                        {...childProps}
                        onHover={handleNodeHover}
                    />
                    {dateGranularity && (
                        <GranularTimeAxis
                            nodes={nodes.filter((d) => !d.isDummy)}
                            height={height - marginBottom - marginTop}
                            marginTop={marginTop}
                            width={xScale(1) - xScale(0)}
                        />
                    )}
                    <Nodes {...childProps} />
                    <Lines
                        {...childProps}
                        onHoverEntity={handleNodeHover}
                        {...{getNodeColor, getNodeText}}
                    />
                    {debug && (
                        <Parents simulation={simulation} nodes={forceNodes} />
                    )}
                    {debug && (
                        <rect className="force-boundary" {...boundary.rect} />
                    )}
                    {!dateGranularity && (
                        <NonlinearTimeAxis
                            dates={datesForAxis}
                            scale={xScale}
                            y={height - marginBottom}
                            dx={(xScale(0) - xScale(1)) / 2}
                        />
                    )}
                    {tooltip && (
                        <Tooltip {...tooltip} width={width} height={height} />
                    )}
                </svg>
            )}
        </React.Fragment>
    );
};

export const InteractiveStoryline = ({children}) => {
    const [selectedEntities, setSelectedEntities] = useState([]);
    const [selectedEvents, setSelectedEvents] = useState([]);

    const calculateSelected = (ev, current, clicked) => {
        if (ev.shiftKey) {
            clicked = new Set(clicked);
            const currentWithoutClicked = current.filter(
                (d) => !clicked.has(d)
            );

            if (
                current.length - currentWithoutClicked.length ===
                clicked.size
            ) {
                // everything clicked is already selected, so remove it
                return currentWithoutClicked;
            } else {
                // merge selection with what is clicked
                return [...currentWithoutClicked, ...clicked];
            }
        } else {
            return clicked;
        }
    };

    const handleClickEntitiy = (ev, d) =>
        setSelectedEntities(calculateSelected(ev, selectedEntities, [d._id]));

    const handleClickEvent = (ev, d, entities) => {
        setSelectedEntities(calculateSelected(ev, selectedEntities, entities));

        setSelectedEvents(
            calculateSelected(ev, selectedEvents, d ? [d._id] : [])
        );
    };

    return (
        <React.Fragment>
            {React.Children.map(children, (child) =>
                cloneElement(child, {
                    ...child.props,
                    onClickEntity: handleClickEntitiy,
                    onClickEvent: handleClickEvent,
                    selectedEntities: selectedEntities,
                    selectedEvents: selectedEvents,
                })
            )}
        </React.Fragment>
    );
};
