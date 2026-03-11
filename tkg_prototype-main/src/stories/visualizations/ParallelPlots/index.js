import {DATE_GRANULARITY_OPTIONS} from '../../../lib/utils';
import {
    HOUR_OF_DAY,
    PARCATS,
    PARCOORDS,
} from '../../../lib/components/constants';
import {data} from '../data/uds';

export const configParallelCoords = {
    graphType: {
        id: PARCOORDS,
    },
    timeRange: ['2014-01-06T08:00:00.000Z', '2014-01-21T07:59:59.000Z'],
    ordering: [
        {
            value: 'g:Gathering.start',
            id: 'g:Gathering.start',
            granularity: HOUR_OF_DAY,
        },
        {
            value: 'g:Gathering.duration_hours',
            id: 'g:Gathering.duration_hours',
        },
        {
            value: 'p:Person.Age',
            id: 'p:Person.Age',
        },
    ],
    color: {
        id: 'l:Location.category',
        value: 'l:Location.category',
    },
};

export const configParallelCats = {
    graphType: {
        id: PARCATS,
    },
    ordering: [
        {
            value: 'l:Location.category',
            id: 'l:Location.category',
        },
        {
            value: 'g:Gathering.start',
            id: 'g:Gathering.start',
            granularity: HOUR_OF_DAY,
        },
        {
            value: 'p:Person.FirstName',
            id: 'p:Person.FirstName',
        },
    ],
    timeRange: ['2014-01-06T08:00:00.000Z', '2014-01-21T07:59:59.000Z'],
    color: {
        id: 'g:Gathering.size',
        value: 'g:Gathering.size',
    },
};

export const argsParallelCoords = {
    ordering_0: 'g:Gathering.start',
    ordering_0_granularity: HOUR_OF_DAY,
    ordering_1: 'g:Gathering.duration_hours',
    ordering_1_granularity: undefined,
    ordering_2: 'p:Person.Age',
    ordering_2_granularity: undefined,
    timeRange: ['2014-01-06', '2014-01-21'],
    color: 'l:Location.category',
    data,
};

export const argsParallelCats = {
    ordering_0: 'l:Location.category',
    ordering_0_granularity: undefined,
    ordering_1: 'g:Gathering.start',
    ordering_1_granularity: HOUR_OF_DAY,
    ordering_2: 'p:Person.FirstName',
    ordering_2_granularity: undefined,
    timeRange: ['2014-01-06', '2014-01-21'],
    color: 'g:Gathering.size',
    data,
};

export const argTypes = {
    ordering_0_granularity: {
        options: [undefined, ...DATE_GRANULARITY_OPTIONS],
        control: {type: 'radio'},
    },
    ordering_1_granularity: {
        options: [undefined, ...DATE_GRANULARITY_OPTIONS],
        control: {type: 'radio'},
    },
    ordering_2_granularity: {
        options: [undefined, ...DATE_GRANULARITY_OPTIONS],
        control: {type: 'radio'},
    },
};
