import React, {useEffect, useMemo, useCallback} from 'react';
import {DateRangePicker3} from '@blueprintjs/datetime2';
import {getTimeRangeEncodings} from '../../lib/components/TimeRangeSelect';

export const DatePickerTest = (props) => {
    const {
        timeRange,
        onSelect,
        timeRangeEncodings: data,
        modifierType,
        getModifiers,
    } = props;

    const timeRangeEncodings = useMemo(() => {
        return getTimeRangeEncodings(data, getModifiers, modifierType);
    }, [data, modifierType, getModifiers]);

    const handleRangeChange = useCallback(
        (value) => {
            if (onSelect) {
                onSelect(value);
            }
        },
        [onSelect]
    );

    useEffect(() => {
        const {styleString, minDate, maxDate} = timeRangeEncodings;

        const styleElement = document.createElement('style');

        styleElement.innerHTML = styleString;
        document.head.appendChild(styleElement);

        handleRangeChange([minDate, maxDate]);

        return () => {
            document.head.removeChild(styleElement);
        };
    }, [timeRangeEncodings]);

    const {modifiers, modifiersClassNames, minDate, maxDate} =
        timeRangeEncodings;

    return (
        <div style={{margin: 50}}>
            <h2 style={{color: 'green', textAlign: 'center'}}>
                Custom DatePicker with Modifiers
            </h2>
            <DateRangePicker3
                value={timeRange}
                onChange={handleRangeChange}
                dayPickerProps={{
                    modifiers: modifiers,
                    modifiersClassNames: modifiersClassNames,
                }}
                minDate={minDate}
                maxDate={maxDate}
            />
        </div>
    );
};
