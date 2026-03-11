import {DATE_GRANULARITY_OPTIONS} from '../../../lib/utils';
import {BAR_CHART, HOUR_OF_DAY} from '../../../lib/components/constants';
import {data} from '../data/uds';

export const args = {
    timeRange: ['2014-01-06', '2014-01-21'],
    xAxis: 'g:Gathering.start',
    xAxis__granularity: undefined,
    yAxis: 'g:Gathering.size',
    yAxis__granularity: undefined,
    facet: 'p:Person.FullName',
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
};

export const config = {
    graphType: {
        id: BAR_CHART,
    },
    xAxis: {
        column: 'g',
        field: 'start',
        id: 'g:Gathering.start',
        granularity: HOUR_OF_DAY,
        value: 'g:Gathering.start',
    },
    timeRange: ['2014-01-06T08:00:00.000Z', '2014-01-21T07:59:59.000Z'],
    yAxis: {
        column: 'g',
        field: 'size',
        id: 'g:Gathering.size',
        value: 'g:Gathering.size',
    },
    facet: {
        column: 'p',
        field: 'FullName',
        id: 'p:Person.FullName',
        value: 'p:Person.FullName',
    },
};
