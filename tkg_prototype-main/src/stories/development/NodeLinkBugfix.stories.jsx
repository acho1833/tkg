import React from 'react';

import {NodeLink} from '../../lib/components/Visualizations/GraphVisualization/NodeLinkGraph';

import {formatters} from '../../lib/utils/formatters';

import session from './data/Q10.json';

const graph = session.graphs[0].query.data;

export default {
    title: 'Development/NodeLink',
    component: NodeLink,
};

const props = {
    graph,
    localeFormats: formatters,
    smin: 0,
    size: {width: 800, height: 450},
    dates: {
        Trip: 'wait_time_start',
    },
    timeRange: ['1/4/14', '1/20/14'],
    nodeLabel: {
        Gathering: 'size',
        Person: 'FullName',
        Purchase: 'price',
        Trip: 'travel_distance_km',
        Location: 'name',
    },
};

export const DefaultExample = () => (
    <div>
        <div>
            Issue: nodes without time connected with single edge can get pushed
            off screen
        </div>
        <div>
            Resolution: Reimplemented d3's forceCenter algorithm to only center
            using x or y. In this case x-centering was disabled to address the
            problem.
        </div>
        <NodeLink {...props} />
    </div>
);
