import {HOUR_OF_DAY, MARKERS} from '../../../lib/components/constants';
import {dataFgbg} from '../data/fgbg-uds-example';

const {foreground, background, combined} = dataFgbg;

export const args = {
    xAxis: 'g:Gathering.start',
    xAxis__granularity: HOUR_OF_DAY,
    yAxis: 'g:Gathering.size',
    yAxis__granularity: undefined,
    timeRange: ['2014-01-06', '2014-01-21'],
    lineColor: 'p:Person.FullName',
    lineStyle: MARKERS,
    foreground,
    background,
    combined,
};
