import {TEMPORAL_GRANULARITIES} from '../TemporalSelects';
import {GRANULARITY, VALUE, UNSET} from '../../constants';

export {FeatureSelect} from './FeatureSelect.react';
export {FeatureDropdown} from './FeatureDropdown.react';

export const getButtonLabel = (selectedOption, selectedSuboption) => {
    let label = 'Not selected';

    if (
        selectedOption &&
        selectedOption[VALUE] &&
        selectedOption[VALUE] !== UNSET
    ) {
        label = `${selectedOption[VALUE]}`;

        if (selectedOption[GRANULARITY]) {
            const selectedGranularity = TEMPORAL_GRANULARITIES.find(
                (granny) => granny.id === selectedOption[GRANULARITY]
            );

            if (selectedGranularity) {
                label = `${label} - ${selectedGranularity[VALUE]}`;
            }
        } else if (
            selectedSuboption &&
            selectedSuboption[VALUE] !== selectedOption[VALUE] // to prevent hypergraph - hypergraph
        ) {
            label = `${label} - ${selectedSuboption[VALUE]}`;
        }
    }
    return label;
};
