import {DATE_GRANULARITY_OPTIONS} from '../../../lib/utils';
import {
    HOUR_OF_DAY,
    COUNT,
    SUM,
    AVERAGE,
} from '../../../lib/components/constants';
import {dataFgbg} from '../data/fgbg-uds-example';

const {foreground, background, combined} = dataFgbg;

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
    aggHow: {
        options: [undefined, COUNT, SUM, AVERAGE],
        control: {type: 'select'},
    },
};

export const combinedArgs = {
    foregroundBackground: {
        layer: 0,
        node: 'p:Person',
    },
};
