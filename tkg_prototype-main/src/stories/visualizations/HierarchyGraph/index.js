import {DATE_GRANULARITY_OPTIONS} from '../../../lib/utils';
import {
    HOUR_OF_DAY,
    COUNT,
    SUM,
    AVERAGE,
} from '../../../lib/components/constants';
import {data} from '../data/uds';

export const config = {
    ordering: [
        {
            value: 'l:Location.name',
            id: 'l:Location.name',
        },
        {
            value: 'g:Gathering.start',
            id: 'g:Gathering.start',
            granularity: HOUR_OF_DAY,
        },
        {
            value: 'p:Person.FullName',
            id: 'p:Person.FullName',
        },
    ],
    timeRange: ['2014-01-06T08:00:00.000Z', '2014-01-21T07:59:59.000Z'],
    aggHow: SUM,
    aggBy: {
        column: 'g',
        field: 'duration_hours',
        id: 'g:Gathering.duration_hours',
        value: 'g:Gathering.duration_hours',
    },
};

export const args = {
    timeRange: ['2014-01-06', '2014-01-21'],
    ordering_0: 'l:Location.name',
    ordering_0_granularity: undefined,
    ordering_1: 'g:Gathering.start',
    ordering_1_granularity: HOUR_OF_DAY,
    ordering_2: 'p:Person.FullName',
    ordering_2_granularity: undefined,
    aggHow: SUM,
    aggBy: 'g:Gathering.duration_hours',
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
    aggHow: {
        options: [undefined, COUNT, SUM, AVERAGE],
        control: {type: 'select'},
    },
};
