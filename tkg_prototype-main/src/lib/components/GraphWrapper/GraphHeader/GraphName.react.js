import React, {useState, useEffect, useCallback, useRef} from 'react';
import {InputGroup} from '@blueprintjs/core';

export const GraphName = (props) => {
    const {name, onChange} = props;

    const [value, setValue] = useState(name);

    const inputRef = useRef();

    useEffect(() => {
        setValue(name);
    }, [name]);

    const submitNameChange = useCallback(() => {
        if (onChange) {
            onChange(value);
        }
    }, [value]);

    const handleChange = (evt) => {
        setValue(evt.currentTarget.value);
    };

    const handleKeyUp = useCallback(
        (evt) => {
            if (evt.key === 'Enter') {
                submitNameChange();

                if (inputRef.current) {
                    inputRef.current.blur();
                }
            }
        },
        [inputRef]
    );

    return (
        <div className={`graph-name`}>
            <InputGroup
                inputRef={inputRef}
                value={value || 'Untitled'}
                onChange={handleChange}
                onKeyUp={handleKeyUp}
                onBlur={submitNameChange}
            />
        </div>
    );
};
