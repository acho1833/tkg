import {AGG_BY, AGG_HOW, AVERAGE, COUNT, NONE, SUM} from '../../constants';

export {RadioFeatureSelect} from './RadioFeatureSelect.react';

export const getUpdatedConfig = (key, value, continuousOptions, config) => {
    const updatedConfig = JSON.parse(JSON.stringify(config));
    updatedConfig[key] = value;

    if (value.id === NONE) {
        delete updatedConfig[key];
    } else {
        if (key === AGG_HOW) {
            if ([SUM, AVERAGE].includes(value) && config[AGG_HOW] === COUNT) {
                const aggById = config[AGG_BY] && config[AGG_BY].id;
                const continuousOption =
                    aggById &&
                    continuousOptions.find((option) => option.id === aggById);

                if (aggById && !continuousOption) {
                    delete updatedConfig[AGG_BY];
                }
            }
        }
    }

    return updatedConfig;
};
