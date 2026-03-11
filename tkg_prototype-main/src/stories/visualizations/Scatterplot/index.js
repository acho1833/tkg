import {DATE_GRANULARITY_OPTIONS} from '../../../lib/utils';
import {
    HOUR_OF_DAY,
    SCATTERPLOT,
    MARKERS,
    LINES,
    LINES_MARKERS,
} from '../../../lib/components/constants';
import {data} from '../data/uds';

export const config = {
    graphType: {
        id: SCATTERPLOT,
    },
    xAxis: {
        column: 'g',
        field: 'start',
        id: 'g:Gathering.start',
        granularity: HOUR_OF_DAY,
        value: 'g:Gathering.start',
    },
    yAxis: {
        column: 'g',
        field: 'size',
        id: 'g:Gathering.size',
        value: 'g:Gathering.size',
    },
    timeRange: ['2014-01-06T08:00:00.000Z', '2014-01-21T07:59:59.000Z'],
    lineColor: {
        column: 'l',
        field: 'category',
        id: 'l:Location.category',
        value: 'l:Location.category',
    },
    lineStyle: MARKERS,
};

export const args = {
    xAxis: 'g:Gathering.start',
    xAxis__granularity: HOUR_OF_DAY,
    yAxis: 'g:Gathering.size',
    yAxis__granularity: undefined,
    timeRange: ['2014-01-06', '2014-01-21'],
    lineColor: 'l:Location.category',
    lineStyle: MARKERS,
    data,
};

export const argTypes = {
    xAxis: {
        description: 'Must be in the format of columName:columnLabel.fieldName',
    },
    xAxis__granularity: {
        options: [undefined, ...DATE_GRANULARITY_OPTIONS],
        control: {type: 'radio'},
    },
    yAxis: {
        description: 'Must be in the format of columName:columnLabel.fieldName',
    },
    yAxis__granularity: {
        options: [undefined, ...DATE_GRANULARITY_OPTIONS],
        control: {type: 'radio'},
    },
    lineStyle: {
        options: [undefined, MARKERS, LINES, LINES_MARKERS],
        control: {type: 'select'},
    },
};
