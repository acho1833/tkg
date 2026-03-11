import React from 'react';
import {FeatureSelect} from '../FeatureSelects';
import {TEMPORAL_GRANULARITIES} from '.';

export const TemporalGranularitySelect = (props) => {
    const {selection, onSelect} = props;

    const temporalGranularities = JSON.parse(
        JSON.stringify(TEMPORAL_GRANULARITIES)
    );

    return (
        <div className="temporal-granularity-select">
            <FeatureSelect
                label="Time Binning"
                options={temporalGranularities}
                selectedOption={selection}
                onSelect={onSelect}
            />
        </div>
    );
};
