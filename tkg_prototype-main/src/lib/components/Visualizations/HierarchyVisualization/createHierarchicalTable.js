import {sum, mean, rollups} from 'd3-array';
import {hierarchy} from 'd3-hierarchy';
import {
    getLabel,
    getDateUsingGranularity,
    getDateUsingGranularityString,
} from '../../../utils';
import {AVERAGE, SUM} from '../../constants';
import {formatters} from '../../../utils/formatters';

export const createHierarchyFromUDS = (data, levels, aggHow, aggBy) => {
    const createLevelAccessor = (props, applyFormat = true) => {
        const {column, field, granularity} = props;
        const idx = data.columns.indexOf(column);

        return (d) => {
            let value = undefined;
            if (idx > -1) {
                const obj = data.nodes[d[idx]];
                value = obj[field];
                if (granularity) {
                    return applyFormat
                        ? getDateUsingGranularityString(value, granularity)
                        : getDateUsingGranularity(value, granularity);
                } else if (applyFormat) {
                    const label = getLabel(obj);

                    if (label in formatters && field in formatters[label]) {
                        return formatters[label][field](value);
                    }
                }
            }
            return value;
        };
    };

    let aggFunc = (D) => D.length;

    if (aggBy) {
        const aggByAccessor = createLevelAccessor(aggBy, false);

        if (aggHow === AVERAGE) {
            aggFunc = (D) => mean(D, aggByAccessor);
        } else if (aggHow === SUM) {
            aggFunc = (D) => sum(D, aggByAccessor);
        }
    }

    // convert tabular data into grouped/rolled up data
    const grouped = rollups(
        data.data,
        aggFunc,
        ...levels.map(createLevelAccessor)
    );

    // construct & sum a hierarchy; return as descendents (list of nodes)
    const nodes = hierarchy([undefined, grouped], (d) =>
        Array.isArray(d) ? d[1] : null
    )
        .sum((d) => {
            // if element 2 is an array, this is not a leaf => return 0
            // else return the value
            return Array.isArray(d[1]) ? 0 : d[1];
        })
        .descendants();

    // add the index of the node in the descendent list (useful for using as node id)
    nodes.forEach((d, i) => (d.index = String(i)));

    // return data in plotly format
    return {
        ids: nodes.map((d) => d.index),
        parents: nodes.map((d) =>
            d.parent && d.parent.index !== 0 && d.parent.index !== '0'
                ? d.parent.index
                : ''
        ),
        labels: nodes.map((d) => d.data[0] || ''),
        values: nodes.map((d) => d.value),
    };
};
