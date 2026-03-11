import {DATE_GRANULARITY_OPTIONS} from '../../../lib/utils';
import {
    HOUR_OF_DAY,
    PARCATS,
    PARCOORDS,
} from '../../../lib/components/constants';
import {
    B_NOT_F,
    FOREGROUND_BACKGROUND,
} from '../../../lib/components/ForegroundVsBackground/constants';
import dataFgbg from '../data/fgbg-uds-example.json';

const {foreground, background, combined} = dataFgbg;

export const configParallelCoords = {
    graphType: {
        id: PARCOORDS,
    },
    timeRange: ['2014-01-06T08:00:00.000Z', '2014-01-21T07:59:59.000Z'],
    ordering: [
        {
            value: 'gathering:Gathering.start',
            id: 'gathering:Gathering.start',
            granularity: HOUR_OF_DAY,
        },
        {
            value: 'gathering:Gathering.duration_hours',
            id: 'gathering:Gathering.duration_hours',
        },
        {
            value: 'suspect:Person.Age',
            id: 'suspect:Person.Age',
        },
    ],
    color: {
        id: 'location:Location.category',
        value: 'location:Location.category',
    },
};

export const configParallelCats = {
    graphType: {
        id: PARCATS,
    },
    ordering: [
        {
            value: 'location:Location.category',
            id: 'location:Location.category',
        },
        {
            value: 'gathering:Gathering.start',
            id: 'gathering:Gathering.start',
            granularity: HOUR_OF_DAY,
        },
        {
            value: 'suspect:Person.FirstName',
            id: 'suspect:Person.FirstName',
        },
    ],
    timeRange: ['2014-01-06T08:00:00.000Z', '2014-01-21T07:59:59.000Z'],
    color: {
        id: 'gathering:Gathering.size',
        value: 'gathering:Gathering.size',
    },
};

export const argsParallelCoords = {
    ordering_0: 'gathering:Gathering.start',
    ordering_0_granularity: HOUR_OF_DAY,
    ordering_1: 'gathering:Gathering.duration_hours',
    ordering_1_granularity: undefined,
    ordering_2: 'suspect:Person.Age',
    ordering_2_granularity: undefined,
    timeRange: ['2014-01-06', '2014-01-21'],
    color: 'location:Location.category',
    foreground,
    background,
    combined,
};

export const argsParallelCoordsOptions = {
    ordering_0: 'gathering:Gathering.start',
    ordering_0_granularity: HOUR_OF_DAY,
    ordering_1: 'gathering:Gathering.duration_hours',
    ordering_1_granularity: undefined,
    ordering_2: 'suspect:Person.Age',
    ordering_2_granularity: undefined,
    timeRange: ['2014-01-06', '2014-01-21'],
    color: 'suspect:Person.FullName',
    foreground,
    background,
    combined,
};

export const argsParallelCats = {
    ordering_0: 'location:Location.category',
    ordering_0_granularity: undefined,
    ordering_1: 'gathering:Gathering.start',
    ordering_1_granularity: HOUR_OF_DAY,
    ordering_2: 'suspect:Person.FirstName',
    ordering_2_granularity: undefined,
    timeRange: ['2014-01-06', '2014-01-21'],
    color: 'gathering:Gathering.size',
    foreground,
    background,
    combined,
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

export const combinedCatsArgs = {
    foregroundBackground: {
        layer: 0,
        node: 'suspect:Person',
    },
};

export const combinedCoordsArgs = {
    background: {
        field: FOREGROUND_BACKGROUND,
        value: B_NOT_F,
        color: '#FFFFFF',
    },
};
