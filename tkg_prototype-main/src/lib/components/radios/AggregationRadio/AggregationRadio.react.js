import {Radio} from '@blueprintjs/core';
import {FeatureDropdown} from '../../selects/FeatureSelects';
import {capitalize} from '../../../utils';
import {COUNT} from '../../constants';

export const AggregationRadio = (props) => {
    const {field, selectedBy, selectedHow, options, onSelectBy, onSelectHow} =
        props;

    return (
        <Radio
            className="aggregation-radio"
            value={field}
            checked={selectedHow === field}
            onClick={onSelectHow}
        >
            <div className="aggregation-label">{capitalize(field)}</div>
            {selectedHow !== COUNT && selectedHow === field && (
                <div className="aggregation-field">
                    <div>Aggregation field</div>
                    <FeatureDropdown
                        selectedOption={selectedBy}
                        onSelect={onSelectBy}
                        options={options}
                    />
                </div>
            )}
        </Radio>
    );
};
