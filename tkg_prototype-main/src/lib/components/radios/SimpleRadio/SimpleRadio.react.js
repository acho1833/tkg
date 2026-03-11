import {Radio} from '@blueprintjs/core';
import {capitalizeAndSeparate} from '../../../utils';

export const SimpleRadio = (props) => {
    const {field, selectedHow, onSelectHow, className} = props;

    return (
        <Radio
            className={`${className}-radio`}
            value={field}
            checked={selectedHow === field}
            onClick={onSelectHow}
        >
            <div className={`${className}-label`}>
                {capitalizeAndSeparate(field)}
            </div>
        </Radio>
    );
};
