import {createHierarchyFromUDS} from './createHierarchicalTable';
import {GRANULARITY, GRAPH_TYPE} from '../../constants';

export {HierarchyVisualization} from './HierarchyVisualization.react';

const getColumn = (value = '') => {
    let column = '';

    const parts = value.split(':');

    if (parts.length) {
        column = parts[0];
    }

    return column;
};

const getProperty = (value = '') => {
    let property = undefined;
    const dotIndex = value.indexOf('.');

    if (dotIndex > -1) {
        property = value.slice(dotIndex + 1, value.length);
    }

    return property;
};

const getOrdering = (ordering = []) => {
    const preppedOrdering = [];

    ordering.forEach((item) => {
        if (item !== undefined && Object.keys(item).length) {
            const column = getColumn(item.value);
            const property = getProperty(item.value);

            const orderedItem = {
                column,
                field: property,
            };

            if (item[GRANULARITY]) {
                orderedItem[GRANULARITY] = item[GRANULARITY];
            }

            preppedOrdering.push(orderedItem);
        }
    });

    return preppedOrdering;
};

export const convertToHierarchicalData = (uds, config) => {
    let result = {};
    let type = '';

    if (uds && uds.data && uds.nodes) {
        if (config) {
            const ordering = config.ordering
                ? getOrdering(config.ordering)
                : [];

            const aggBy = config.aggBy || '';
            const aggHow = config.aggHow || '';
            result = createHierarchyFromUDS(uds, ordering, aggHow, aggBy);

            type = config[GRAPH_TYPE] && config[GRAPH_TYPE]['id'];
        }
    }

    return {
        ...{type, branchvalues: 'remainder'},
        ...result,
    };
};
