import React, {useState} from 'react';

import {DatePickerTest} from './DatePickerTest.react';

import {data} from './data/timeRangeEncodings';
import {getModifiers, GRAY_BACKGROUND, COLOR_CIRCLES} from './modifiers';

import '@blueprintjs/core/lib/css/blueprint.css';
import '@blueprintjs/datetime2/lib/css/blueprint-datetime2.css';

import '../assets/stories.css';

export default {
    title: 'development/DatePickerTest',
    component: DatePickerTest,
};

export const DefaultExample = () => {
    const [timeRange, setTimeRange] = useState([null, null]);

    const handleTimeRange = (value) => {
        setTimeRange(value);
    };

    return (
        <div style={{display: 'flex', flexDirection: 'column'}}>
            <DatePickerTest
                tabId={1}
                timeRange={timeRange}
                onSelect={handleTimeRange}
                timeRangeEncodings={data}
                modifierType={COLOR_CIRCLES}
                getModifiers={getModifiers}
            />
        </div>
    );
};

export const GrayBackgroundExample = () => {
    const [timeRange, setTimeRange] = useState([null, null]);

    const handleTimeRange = (value) => {
        setTimeRange(value);
    };

    return (
        <div
            className="date-picker-test gray-background"
            style={{display: 'flex', flexDirection: 'column'}}
        >
            <DatePickerTest
                tabId={1}
                timeRange={timeRange}
                onSelect={handleTimeRange}
                timeRangeEncodings={data}
                modifierType={GRAY_BACKGROUND}
                getModifiers={getModifiers}
            />
        </div>
    );
};

export const ColorCirclesExample = () => {
    const [timeRange, setTimeRange] = useState([null, null]);

    const handleTimeRange = (value) => {
        setTimeRange(value);
    };

    return (
        <div
            className="date-picker-test"
            style={{display: 'flex', flexDirection: 'column'}}
        >
            <DatePickerTest
                tabId={1}
                timeRange={timeRange}
                onSelect={handleTimeRange}
                timeRangeEncodings={data}
            />
        </div>
    );
};
