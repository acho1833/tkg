import * as d3 from 'd3';
import {parse} from 'date-fns';
import {getModifiers} from './modifiers';

export {TimeRangeSelect} from './TimeRangeSelect.react';

const getUtcDate = (dateStr) => {
    const parsed = parse(dateStr, 'yyyy-MM-dd', new Date());
    return parsed;
};

const ORANGES = ['#FFE0BB', '#FFC379', '#F2A343', '#D57500'];

export const getTimeRangeEncodings = (
    data = [],
    getModifiersFunc = getModifiers,
    modifierType = ''
) => {
    let encodings = {};

    const dateCounts = data.reduce((acc, {date, count}) => {
        acc[date] = (acc[date] || 0) + count;
        return acc;
    }, {});

    const counts = Object.values(dateCounts);
    const dates = Object.keys(dateCounts);

    const uniqueCounts = [...new Set(counts)];
    const numberOfBins = uniqueCounts.length;

    if (numberOfBins) {
        const minCount = Math.min(...counts);
        const maxCount = Math.max(...counts);

        dates.sort();

        const minDate = getUtcDate(dates[0]);
        const maxDate = getUtcDate(dates[dates.length - 1]);

        const colorScale = d3
            .scaleQuantize()
            .domain([minCount, maxCount])
            .range(d3.range(numberOfBins));

        const interpolator = d3.piecewise(d3.interpolateRgb, ORANGES);

        const colors = d3
            .scaleSequential()
            .domain([1, numberOfBins])
            .interpolator(interpolator);

        const binDates = {};
        const classNames = {};
        const bins = {};

        dates.forEach((dateStr) => {
            const count = dateCounts[dateStr];
            const binCount = colorScale(count);
            const modifierName = `date-picker-day-count${dateStr}`;
            const dateObj = getUtcDate(dateStr);

            binDates[modifierName] = dateObj;

            if (!classNames[modifierName]) {
                classNames[modifierName] = modifierName;
                bins[modifierName] = binCount;
            }
        });

        let styleString = '';

        Object.keys(binDates).forEach((binDate) => {
            styleString += getModifiersFunc(
                colors,
                bins[binDate],
                binDate,
                binDates,
                modifierType
            );
        });

        encodings = {
            modifiers: binDates,
            modifiersClassNames: classNames,
            minDate,
            maxDate,
            minCount,
            maxCount,
            styleString,
        };
    }

    return encodings;
};
