import {dataFgbg} from '../data/fgbg-uds-example';

const {foreground, background, combined} = dataFgbg;

export const args = {
    timeRange: ['2014-01-06', '2014-01-21'],
    xAxis: 'g:Gathering.start',
    xAxis__granularity: undefined,
    yAxis: 'g:Gathering.size',
    yAxis__granularity: undefined,
    facet: 'p:Person.FullName',
    foreground,
    background,
    combined,
};
