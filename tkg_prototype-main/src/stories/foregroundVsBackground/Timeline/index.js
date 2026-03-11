import {dataFgbg} from '../data/fgbg-uds-example';

const {foreground, background, combined} = dataFgbg;

export const args = {
    startTime: 'g:Gathering.start',
    endTime: 'g:Gathering.end',
    timeRange: ['2014-01-06', '2014-01-21'],
    yAxis: 'l:Location.name',
    lineColor: 'p:Person.FullName',
    foreground,
    background,
    combined,
};
