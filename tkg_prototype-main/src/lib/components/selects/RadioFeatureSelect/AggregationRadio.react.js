import {Radio} from '@blueprintjs/core';
import {FeatureDropdown} from '../FeatureSelects';
import {capitalize} from '../../../utils';
import {COUNT} from '../../constants';

export const AggregationRadio = (props) => {
    const {
        field,
        selectedBy,
        selectedHow,
        continuousOptions,
        featureOptions,
        onSelectBy,
        onSelectHow,
    } = props;

    return (
        <Radio
            className="aggregation-radio"
            value={field}
            checked={selectedHow === field}
            onClick={onSelectHow}
        >
            <div className="aggregation-label">{capitalize(field)}</div>

            {selectedHow === field && (
                <div className="aggregation-field">
                    <div>Aggregation field</div>
                    <FeatureDropdown
                        selectedOption={selectedBy}
                        onSelect={onSelectBy}
                        options={
                            selectedHow === COUNT
                                ? featureOptions
                                : continuousOptions
                        }
                    />
                </div>
            )}
        </Radio>
    );
};
