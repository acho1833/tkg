import {mean} from 'd3-array';

export {GraphVisualization} from './GraphVisualization.react';

export const AXIS_HEIGHT = 50;

// implementation of d3 centering except, but allowing for centering only in one direction potentially
export const forceCenter = (cx, cy) => {
    let nodes = undefined;

    function force(alpha) {
        const dx = cx - mean(nodes, (d) => d.x);
        const dy = cy - mean(nodes, (d) => d.y);

        for (const v of nodes) {
            if (cx !== undefined) {
                v.x += dx;
            }
            if (cy !== undefined) {
                v.y += dy;
            }
        }
    }

    force.initialize = (newNodes) => {
        nodes = newNodes;
    };

    return force;
};
