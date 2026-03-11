import {drag} from 'd3-drag';

export {HypergraphComponent} from './HypergraphComponent.react';

const clip = (v, beg, end) => {
    return Math.min(Math.max(v, beg), end);
};

export const boundaryForceRectangle = (x1, x2, y1, y2) => {
    let nodes;

    function applyForce(alpha) {
        const strongerAlpha = 1.0; // Math.sqrt(alpha);

        nodes.forEach((d) => {
            const {x, y, width = 0, height = 0} = d;

            const jx = Math.min(x2 - width / 2, Math.max(x1 + width / 2, x));
            const jy = Math.min(y2 - height / 2, Math.max(y1 + height / 2, y));

            d.vx += strongerAlpha * (jx - x);
            d.vy += strongerAlpha * (jy - y);
        });
    }

    applyForce.rect = {
        x: x1,
        y: y1,
        width: x2 - x1,
        height: y2 - y1,
    };

    applyForce.initialize = (d) => (nodes = d);

    return applyForce;
};

export const boundaryForce = (width, height, padding) =>
    boundaryForceRectangle(padding, width - padding, padding, height - padding);

const handleDrag = (subject, {x, y}, constraints) => {
    subject.parent.fy = y;
};

export const dragBehavior = (selection, simulation, constraints) => {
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
