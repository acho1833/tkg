import {DATE_GRANULARITY_OPTIONS} from '../../../lib/utils';

import results from '../data/query_results_with_optimal_node_orders';

export const cleanHypergraph = ({columns, data, nodes}) => ({
    columns,
    data,
    nodes,
});

export const args = {
    hypergraph: cleanHypergraph(results),
    debug: false,
    collapse: true,
    size: {width: 800, height: 450},
    linewidth: 3,
    projection: {date: 'gathering.start'},
    dateGranularity: undefined,
    timeRange: ['1/4/14', '1/20/14'],
    nodeLabel: {
        Gathering: 'size',
        Person: 'FullName',
        Purchase: 'price',
        Trip: 'travel_distance_km',
        Location: 'name',
    },
    nodeColor: undefined,
};

export const argTypes = {
    dateGranularity: {
        options: [undefined, ...DATE_GRANULARITY_OPTIONS],
        control: {type: 'radio'},
    },
    nodeColor: {
        options: [
            'Default (Label)',
            'Location.name',
            'Location.category & Person.CurrentEmploymentType',
            'Gathering.size',
        ],
        mapping: {
            'Default (Label)': undefined,
            'Location.name': {Location: 'name'},
            'Location.category & Person.CurrentEmploymentType': {
                Location: 'category',
                Person: 'CurrentEmploymentType',
            },
            'Gathering.size': {Gathering: 'size'},
        },
    },
};
