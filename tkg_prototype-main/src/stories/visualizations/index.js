import {getColumnAndField} from '../../lib/utils';
import {GRANULARITY, BASE_WIDTH} from '../../lib/components/constants';

export const getPreppedItem = (item, granularity) => {
    const {column, field} = getColumnAndField(item);
    const preppedItem = {
        value: item,
        id: item,
        column,
        field,
    };

    if (granularity) {
        preppedItem[GRANULARITY] = granularity;
    }

    return preppedItem;
};

export const getConfigItem = (config, itemName, item, granularity) => {
    const preppedItem = getPreppedItem(item, granularity);

    return {
        ...config[itemName],
        ...preppedItem,
    };
};

export const getOrderItem = (item, granularity) => {
    const orderItem = {value: item, id: item};
    if (granularity) {
        orderItem[GRANULARITY] = granularity;
    }

    return orderItem;
};

export const updateOrdering = (ordering = [], item, granularity) => {
    if (item) {
        ordering.push(getOrderItem(item, granularity));
    }
};

export const SIZE = {
    width: BASE_WIDTH,
    height: 400,
};

export const maybeAddOrdering = (ordering = [], index, item, field = '') => {
    if (item && index !== undefined && field) {
        if (item.layer === index) {
            const ordering_index = `${item.node}.${field}`;
            updateOrdering(ordering, ordering_index);
        }
    }
};
