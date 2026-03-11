import {capitalize} from '../../../utils';

export {TemporalSelects} from './TemporalSelects.react';
export {TemporalGranularitySelect} from './TemporalGranularitySelect.react';

const TEMPORAL_GRANULARITIES_LIST = [
    'day of month',
    'month of year',
    'year',
    'hour of day',
    'day of year',
    'ISO week of year',
    'ISO day of week',
];

export const TEMPORAL_GRANULARITIES = TEMPORAL_GRANULARITIES_LIST.map(
    (granularity) => {
        const parts = granularity.split(' ');
        let camelCase = '';

        parts.forEach((part, index) => {
            if (!index) {
                camelCase = part.toLowerCase();
            } else {
                camelCase = `${camelCase}${capitalize(part)}`;
            }
        });

        return {id: camelCase, value: granularity};
    }
);
