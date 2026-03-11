import React, {useState} from 'react';

import {TimeRangeSelect} from '../../lib/components/TimeRangeSelect';

import {
    getModifiers,
    GRAY_BACKGROUND,
    CIRCLES,
    COLOR_CIRCLES,
    COLOR_CIRCLES_GREY_SELECTION,
    NUMBERS,
    COLOR_NUMBERS,
    CIRCLE_SELECTION,
    CIRCLE_SELECTION_OUTLINE,
    SIZING,
} from './modifiers';

import {data} from './data/timeRangeEncodings';

import '@blueprintjs/core/lib/css/blueprint.css';
import '@blueprintjs/datetime2/lib/css/blueprint-datetime2.css';
import '../assets/stories.css';

export default {
    title: 'development/TimeRangeSelect',
    component: TimeRangeSelect,
};

export const CirclesExample = () => {
    const [timeRange, setTimeRange] = useState([null, null]);

    const handleTimeRange = (value) => {
        setTimeRange(value);
    };

    return (
        <div style={{display: 'flex', flexDirection: 'column'}}>
            <TimeRangeSelect
                tabId={1}
                timeRange={timeRange}
                onSelect={handleTimeRange}
                timeRangeEncodings={data}
                modifierType={CIRCLES}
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
        <div style={{display: 'flex', flexDirection: 'column'}}>
            <TimeRangeSelect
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

export const ColorCirclesGreySelectionExample = () => {
    const [timeRange, setTimeRange] = useState([null, null]);

    const handleTimeRange = (value) => {
        setTimeRange(value);
    };

    return (
        <div style={{display: 'flex', flexDirection: 'column'}}>
            <TimeRangeSelect
                tabId={1}
                timeRange={timeRange}
                onSelect={handleTimeRange}
                timeRangeEncodings={data}
                modifierType={COLOR_CIRCLES_GREY_SELECTION}
                getModifiers={getModifiers}
            />
        </div>
    );
};

export const NumbersExample = () => {
    const [timeRange, setTimeRange] = useState([null, null]);

    const handleTimeRange = (value) => {
        setTimeRange(value);
    };

    return (
        <div style={{display: 'flex', flexDirection: 'column'}}>
            <TimeRangeSelect
                tabId={1}
                timeRange={timeRange}
                onSelect={handleTimeRange}
                timeRangeEncodings={data}
                modifierType={NUMBERS}
                getModifiers={getModifiers}
            />
        </div>
    );
};

export const ColorNumbersExample = () => {
    const [timeRange, setTimeRange] = useState([null, null]);

    const handleTimeRange = (value) => {
        setTimeRange(value);
    };

    return (
        <div style={{display: 'flex', flexDirection: 'column'}}>
            <TimeRangeSelect
                tabId={1}
                timeRange={timeRange}
                onSelect={handleTimeRange}
                timeRangeEncodings={data}
                modifierType={COLOR_NUMBERS}
                getModifiers={getModifiers}
            />
        </div>
    );
};

export const CircleSelectionExample = () => {
    const [timeRange, setTimeRange] = useState([null, null]);

    const handleTimeRange = (value) => {
        setTimeRange(value);
    };

    return (
        <div style={{display: 'flex', flexDirection: 'column'}}>
            <TimeRangeSelect
                tabId={1}
                timeRange={timeRange}
                onSelect={handleTimeRange}
                timeRangeEncodings={data}
                modifierType={CIRCLE_SELECTION}
                getModifiers={getModifiers}
            />
        </div>
    );
};

export const CircleSelectionOutlineExample = () => {
    const [timeRange, setTimeRange] = useState([null, null]);

    const handleTimeRange = (value) => {
        setTimeRange(value);
    };

    return (
        <div style={{display: 'flex', flexDirection: 'column'}}>
            <TimeRangeSelect
                tabId={1}
                timeRange={timeRange}
                onSelect={handleTimeRange}
                timeRangeEncodings={data}
                modifierType={CIRCLE_SELECTION_OUTLINE}
                getModifiers={getModifiers}
            />
        </div>
    );
};

export const SizingExample = () => {
    const [timeRange, setTimeRange] = useState([null, null]);

    const handleTimeRange = (value) => {
        setTimeRange(value);
    };

    return (
        <div style={{display: 'flex', flexDirection: 'column'}}>
            <TimeRangeSelect
                tabId={1}
                timeRange={timeRange}
                onSelect={handleTimeRange}
                timeRangeEncodings={data}
                modifierType={SIZING}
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
        <div style={{display: 'flex', flexDirection: 'column'}}>
            <TimeRangeSelect
                tabId={1}
                timeRange={timeRange}
                onSelect={handleTimeRange}
                timeRangeEncodings={data}
                modifierType={GRAY_BACKGROUND}
                getModifiers={getModifiers}
                popoverClassName="gray-background"
            />
        </div>
    );
};
