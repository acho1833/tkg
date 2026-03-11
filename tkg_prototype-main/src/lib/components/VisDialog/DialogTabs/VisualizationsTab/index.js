import {format} from 'date-fns';

export {VisualizationsTab} from './VisualizationsTab.react';

export const formatDate = (value) => {
    let formattedDate = value;

    if (typeof value === 'object') {
        formattedDate = format(value, 'MM-dd-yyyy H:mm:ss');
    } else if (typeof value === 'string') {
        const dateValue = new Date(value);
        formattedDate = format(dateValue, 'MM-dd-yyyy H:mm:ss');
    }

    return formattedDate;
};
