import {results} from '../data/query_results';

export const cleanGraph = ({nodes, links}) => ({
    nodes,
    links,
});

export const args = {
    graph: cleanGraph(results),
    size: {width: 800, height: 450},
    dates: {
        Purchase: 'date',
    },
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
    nodeColor: {
        options: [
            'Default (Label)',
            'Location.name',
            'Location.category & Person.CurrentEmploymentType',
            'Purchase.price',
        ],
        mapping: {
            'Default (Label)': undefined,
            'Location.name': {Location: 'name'},
            'Location.category & Person.CurrentEmploymentType': {
                Location: 'category',
                Person: 'CurrentEmploymentType',
            },
            'Purchase.price': {Purchase: 'price'},
        },
    },
};
