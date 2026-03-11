import {DATE_GRANULARITY_OPTIONS} from '../../../lib/utils';
import {
    HEATMAPSCATTERPLOT,
    COUNT,
    SUM,
    AVERAGE,
    EQUALS,
    EXCLUDES,
    LESS_THAN,
    GREATER_THAN,
    LESS_THAN_OR_EQUAL,
    GREATER_THAN_OR_EQUAL,
    BETWEEN,
    EQUALS_SIGNS,
    HOUR_OF_DAY,
} from '../../../lib/components/constants';
import {data} from '../data/uds';

export const config = {
    graphType: {
        id: HEATMAPSCATTERPLOT,
    },
    xAxis: {
        value: 'g:Gathering.start',
        id: 'g:Gathering.start',
        granularity: undefined,
        column: 'g',
        field: 'start',
        columnIdx: 1,
    },
    timeRange: ['2014-01-06T08:00:00.000Z', '2014-01-21T07:59:59.000Z'],
    yAxis: {
        value: 'l:Location.name',
        id: 'l:Location.name',
        column: 'l',
        field: 'name',
        columnIdx: 2,
    },
    aggHow: SUM,
    aggBy: {
        column: 'g',
        field: 'duration_hours',
        id: 'g:Gathering.duration_hours',
        value: 'g:Gathering.duration_hours',
        columnIdx: 1,
    },
    scatterDotsColor: {
        value: 'g:Gathering.size',
        id: 'g:Gathering.size',
        column: 'g',
        field: 'size',
        columnIdx: 1,
    },
    comparisonFilter: {
        id: 'p:Person.CurrentEmploymentType',
        value: 'p:Person.CurrentEmploymentType',
        categorical: true,
        column: 'p',
        field: 'CurrentEmploymentType',
        columnIdx: 0,
    },
    comparison: {
        id: EQUALS,
        value: EQUALS,
    },
    comparisonValue: {
        column: 'Engineering',
        field: 'Engineering',
        id: 'Engineering',
        value: 'Engineering',
    },
};

export const args = {
    xAxis: 'g:Gathering.start',
    xAxis__granularity: HOUR_OF_DAY,
    yAxis: 'l:Location.name',
    yAxis__granularity: undefined,
    timeRange: ['2014-01-06', '2014-01-21'],
    aggHow: SUM,
    aggBy: 'g:Gathering.duration_hours',
    scatterDotsColor: 'g:Gathering.size',
    scatterDotsColor__granularity: undefined,
    comparisonFilter: 'p:Person.CurrentEmploymentType',
    comparisonFilter__granularity: undefined,
    comparison: EQUALS,
    comparisonValue: 'Engineering',
    data,
};

export const argTypes = {
    xAxis__granularity: {
        options: [undefined, ...DATE_GRANULARITY_OPTIONS],
        control: {type: 'radio'},
    },
    yAxis__granularity: {
        options: [undefined, ...DATE_GRANULARITY_OPTIONS],
        control: {type: 'radio'},
    },
    scatterDotsColor: {
        control: {type: 'text'},
    },
    scatterDotsColor__granularity: {
        options: [undefined, ...DATE_GRANULARITY_OPTIONS],
        control: {type: 'radio'},
    },
    comparisonValue: {
        control: {type: 'text'},
    },
    comparisonFilter__granularity: {
        options: [undefined, ...DATE_GRANULARITY_OPTIONS],
        control: {type: 'radio'},
    },
    comparison: {
        options: [
            undefined,
            EQUALS,
            EXCLUDES,
            LESS_THAN,
            GREATER_THAN,
            LESS_THAN_OR_EQUAL,
            GREATER_THAN_OR_EQUAL,
            BETWEEN,
            EQUALS_SIGNS,
        ],
        control: {type: 'select'},
    },
    aggHow: {
        options: [undefined, COUNT, SUM, AVERAGE],
        control: {type: 'select'},
    },
};
