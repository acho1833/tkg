import React from 'react';
import PropTypes from 'prop-types';

import {select} from 'd3-selection';
import {scaleLinear, scaleTime} from 'd3-scale';
import {axisBottom} from 'd3-axis';

export const Axis = ({width, scale, dates = true, ...rest}) => {
    const xScale = dates ? scaleTime().nice() : scaleLinear();

    const [xmin, xmax] = scale.range();
    xScale.domain([scale.invert(xmin), scale.invert(xmax)]).range([xmin, xmax]);

    const xAxis = axisBottom(xScale);

    return (
        <g
            {...rest}
            ref={(ele) => {
                const ax = select(ele).call(xAxis);

                if (dates) {
                    ax.selectAll('text')
                        .attr('y', 0)
                        .attr('x', 9)
                        .attr('dy', '1em')
                        .attr('transform', 'rotate(45)')
                        .style('text-anchor', 'start');
                }
            }}
        />
    );
};

Axis.defaultProps = {};

Axis.propTypes = {
    /**
     * The ID used to identify this component in Dash callbacks.
     */
    id: PropTypes.string,

    /**
     * A label that will be printed when this component is rendered.
     */
    width: PropTypes.any,

    /**
     * The value displayed in the input.
     */
    scale: PropTypes.any,

    /**
     * Data from query.
     */
    dates: PropTypes.any,
};
