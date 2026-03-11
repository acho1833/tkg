import {format, getDayOfYear, getWeek} from 'date-fns';
import {roundTo} from '../FilterFieldSelect';
import {
    COMPARISON_FILTER,
    GRANULARITY,
    NO_BINNING,
    DEFAULT_DATE_FORMAT,
    DAY_OF_YEAR,
    WEEK_OF_YEAR,
} from '../../constants';

export {ComparisonSelect} from './ComparisonSelect.react';

export const getRenderedLabel = (value, roundingFactor, config) => {
    let label = value;

    switch (config[COMPARISON_FILTER][GRANULARITY]) {
        case DAY_OF_YEAR: {
            label = getDayOfYear(value);
            break;
        }
        case WEEK_OF_YEAR: {
            label = getWeek(value);
            break;
        }
        case NO_BINNING: {
            label = format(value, DEFAULT_DATE_FORMAT);
            break;
        }
        default: {
            label = roundTo(value, roundingFactor);
        }
    }

    return label;
};
