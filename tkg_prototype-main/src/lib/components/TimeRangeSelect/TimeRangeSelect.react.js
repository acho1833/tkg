import React, {useCallback, useContext, useEffect, useMemo} from 'react';
import {DateRangeInput3 as DateRangeInput} from '@blueprintjs/datetime2';
import {OverlaysProvider} from '@blueprintjs/core';
import {TabsContext} from '../../context/TabsContext.react';
import {getTimeRangeEncodings} from '.';
import enUS from 'date-fns/locale/en-US';

import './timeRangeSelect.css';

const loadDateFnsLocale = async (localeCode) => {
    const localeModule = await import(
        `../../../../node_modules/date-fns/locale/${localeCode}/index.js`
    );
    return localeModule.default;
};

export const TimeRangeSelect = (props) => {
    const {
        tabId,
        timeRange,
        importedTimeRange,
        onSelect,
        timeRangeEncodings: data,
        modifierType,
        getModifiers,
        popoverClassName = '',
    } = props;

    const timeRangeEncodings = useMemo(() => {
        return getTimeRangeEncodings(data, getModifiers, modifierType);
    }, [data, modifierType, getModifiers]);

    const tabsState = useContext(TabsContext) || {};
    const {updateTimeRange} = tabsState;

    const handleRangeChange = useCallback(
        (value) => {
            if (updateTimeRange) {
                updateTimeRange(tabId, value);
            } else if (onSelect) {
                onSelect(value);
            }
        },
        [updateTimeRange, onSelect]
    );

    useEffect(() => {
        const {styleString} = timeRangeEncodings;

        const minDate =
            importedTimeRange && importedTimeRange[0]
                ? new Date(importedTimeRange[0])
                : timeRangeEncodings.minDate;
        const maxDate =
            importedTimeRange && importedTimeRange[1]
                ? new Date(importedTimeRange[1])
                : timeRangeEncodings.maxDate;

        const styleElement = document.createElement('style');

        styleElement.innerHTML = styleString;
        document.head.appendChild(styleElement);

        if (maxDate && !(importedTimeRange && importedTimeRange[1])) {
            maxDate.setHours(23);
            maxDate.setMinutes(59);
            maxDate.setSeconds(59);
        }

        handleRangeChange([minDate, maxDate]);

        return () => {
            document.head.removeChild(styleElement);
        };
    }, [timeRangeEncodings, importedTimeRange]);

    const {
        modifiers,
        modifiersClassNames,
        minDate,
        maxDate,
        minCount,
        maxCount,
    } = timeRangeEncodings;

    const footerElement = (
        <div className="footer-container">
            <div className="gradient-footer"></div>
            <div className="footer-counts">
                <span className="min-count">{minCount} events</span>
                <span className="max-count">{maxCount} events</span>
            </div>
        </div>
    );

    return (
        <div className="time-range-select">
            <div className="select-label">Tab Timeline:</div>
            <OverlaysProvider>
                <DateRangeInput
                    locale={enUS}
                    value={timeRange}
                    onChange={handleRangeChange}
                    shortcuts={false}
                    timePickerProps={{includeTime: true, precision: undefined}}
                    footerElement={footerElement}
                    dateFnsLocaleLoader={loadDateFnsLocale}
                    dayPickerProps={{
                        modifiers: modifiers,
                        modifiersClassNames: modifiersClassNames,
                        className: popoverClassName,
                    }}
                    allowSingleDayRange={true}
                    minDate={minDate}
                    maxDate={maxDate}
                />
            </OverlaysProvider>
        </div>
    );
};
