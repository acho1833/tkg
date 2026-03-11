import {
    COUNT,
    AVERAGE,
    EQUALS,
    GREATER_THAN,
    HOUR_OF_DAY,
} from '../../../lib/components/constants';
import {dataFgbg} from '../data/fgbg-uds-example';
import purchaseData from '../data/fgbg-purchase-example.json';
import homeVisitingData from '../data/fgbg-uds-example-complex.json';

const {foreground, background, combined} = dataFgbg;

export const args1 = {
    xAxis: 'g:Gathering.start',
    xAxis__granularity: HOUR_OF_DAY,
    yAxis: 'l:Location.name',
    yAxis__granularity: undefined,
    timeRange: ['2014-01-06', '2014-01-21'],
    aggHow: COUNT,
    aggBy: 'g:Gathering.duration_hours',
    scatterDotsColor: 'p:Person.FullName',
    scatterDotsColor__granularity: undefined,
    comparisonFilter: 'p:Person.CurrentEmploymentType',
    comparisonFilter__granularity: undefined,
    comparison: EQUALS,
    comparisonValue: 'Security',
    foreground,
    background,
    combined,
};

const {
    foreground: fgPurchaseData,
    background: bgPurchaseData,
    combined: combinedPurchaseData,
} = purchaseData;

export const args2 = {
    xAxis: 'p:Person.FullName',
    xAxis__granularity: undefined,
    yAxis: 'l:Location.name',
    yAxis__granularity: undefined,
    timeRange: ['2014-01-06', '2014-01-21'],
    aggHow: AVERAGE,
    aggBy: 'b:Purchase.price',
    scatterDotsColor: 'l:Location.name',
    scatterDotsColor__granularity: undefined,
    comparisonFilter: 'b:Purchase.price',
    comparisonFilter__granularity: undefined,
    comparison: GREATER_THAN,
    comparisonValue: '2',
    foreground: fgPurchaseData,
    background: bgPurchaseData,
    combined: combinedPurchaseData,
};

const {
    foreground: fgHomeVisiting,
    background: bgHomeVisiting,
    combined: combinedHomeVisiting,
} = homeVisitingData;

export const args3 = {
    xAxis: 'resident:Person.FullName',
    xAxis__granularity: undefined,
    yAxis: 'location:Location.name',
    yAxis__granularity: undefined,
    timeRange: ['2014-01-06', '2014-01-21'],
    aggHow: AVERAGE,
    aggBy: 'gathering:Gathering.size',
    scatterDotsColor: 'visitor:Person.FullName',
    scatterDotsColor__granularity: undefined,
    comparisonFilter: 'gathering:Gathering.size',
    comparisonFilter__granularity: undefined,
    comparison: GREATER_THAN,
    comparisonValue: '2',
    foreground: fgHomeVisiting,
    background: bgHomeVisiting,
    combined: combinedHomeVisiting,
};
