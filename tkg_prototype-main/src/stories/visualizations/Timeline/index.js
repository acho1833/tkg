import {SIMPLETIMELINE} from '../../../lib/components/constants';
import {data} from '../data/uds';

export const config = {
    graphType: {
        id: SIMPLETIMELINE,
    },
    startTime: {
        column: 'g',
        field: 'start',
        id: 'g:Gathering.start',
        value: 'g:Gathering.start',
    },
    timeRange: ['2014-01-06T08:00:00.000Z', '2014-01-21T07:59:59.000Z'],
    endTime: {
        column: 'g',
        field: 'end',
        id: 'g:Gathering.end',
        value: 'g:Gathering.end',
    },
    yAxis: {
        column: 'l',
        field: 'name',
        id: 'l:Location.name',
        value: 'l:Location.name',
    },
    lineColor: {
        column: 'p',
        field: 'FullName',
        id: 'p:Person.FullName',
        value: 'p:Person.FullName',
    },
};

export const args = {
    startTime: 'g:Gathering.start',
    endTime: 'g:Gathering.end',
    timeRange: ['2014-01-06', '2014-01-21'],
    yAxis: 'l:Location.name',
    lineColor: 'p:Person.FullName',
    data,
};
