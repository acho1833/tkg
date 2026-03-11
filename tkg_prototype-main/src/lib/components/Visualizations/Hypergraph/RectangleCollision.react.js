import React, {useState, useEffect} from 'react';
import PropTypes from 'prop-types';

import {select} from 'd3-selection';
import {scaleOrdinal} from 'd3-scale';
import {schemeCategory10} from 'd3-scale-chromatic';

import {quadtree} from 'd3-quadtree';
import {forceSimulation, forceX, forceY} from 'd3-force';

// https://observablehq.com/@roblallier/rectangle-collision-force

export function forceCollide(width, height, padding = 5) {
    let nodes;

    function force(alpha) {
        const quad = quadtree(
            nodes,
            (d) => d.x,
            (d) => d.y
        );
        for (const d of nodes) {
            quad.visit((q, x1, y1, x2, y2) => {
                let updated = false;
                if (q.data && q.data !== d) {
                    let x = d.x - q.data.x,
                        y = d.y - q.data.y,
                        xSpacing = padding + (q.data.width + d.width) / 2,
                        ySpacing = padding + (q.data.height + d.height) / 2,
                        absX = Math.abs(x),
                        absY = Math.abs(y),
                        l,
                        lx,
                        ly;

                    if (absX < xSpacing && absY < ySpacing) {
                        l = Math.sqrt(x * x + y * y);

                        lx = (absX - xSpacing) / l;
                        ly = (absY - ySpacing) / l;

                        // the one that's barely within the bounds probably triggered the collision
                        if (Math.abs(lx) > Math.abs(ly)) {
                            lx = 0;
                        } else {
                            ly = 0;
                        }
                        d.x -= x *= lx;
                        d.y -= y *= ly;
                        q.data.x += x;
                        q.data.y += y;

                        updated = true;
                    }
                }
                return updated;
            });
        }
    }

    force.initialize = (_) => (nodes = _);

    return force;
}

const Nodes = ({simulation, nodes}) => {
    const color = scaleOrdinal(schemeCategory10);

    return (
        <g
            className="nodes"
            ref={(ele) => {
                const rects = select(ele)
                    .selectAll('rect')
                    .data(nodes)
                    .join('rect')
                    .attr('fill', (d, i) => color(i))
                    .attr('width', (d) => d.width)
                    .attr('height', (d) => d.height);

                simulation.on('tick.nodes', () => {
                    rects
                        .attr('x', (d) => d.x - d.width / 2)
                        .attr('y', (d) => d.y - d.height / 2);
                });
            }}
        />
    );
};

const RectangleCollision = ({size, nodes}) => {
    // sizing
    const {width, height} = size;

    // force simulation
    const [simulation] = useState(forceSimulation());

    useEffect(() => {
        // setup forces
        simulation
            .nodes(nodes)
            .force('x', forceX(width / 2).strength(0.05))
            .force('y', forceY(height / 2).strength(0.05))
            .force('collide', forceCollide(width, height));

        simulation.alpha(1).restart();
    }, [nodes, width, height]);

    return (
        simulation && (
            <svg
                className="orthogonal"
                style={{width, height, border: '1px solid black'}}
            >
                <Nodes simulation={simulation} nodes={nodes} />
            </svg>
        )
    );
};

RectangleCollision.defaultProps = {};

RectangleCollision.propTypes = {
    /**
     * The ID used to identify this component in Dash callbacks.
     */
    id: PropTypes.string,

    /**
     * A label that will be printed when this component is rendered.
     */
    size: PropTypes.any,

    /**
     * The value displayed in the input.
     */
    nodes: PropTypes.any,
};
