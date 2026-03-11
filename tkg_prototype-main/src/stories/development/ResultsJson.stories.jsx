import React from 'react';
import {ResultsJson} from '../../lib/components/VisDialog/DialogTabs/QueryTab/ResultsJson';
import {SELECTED_FEATURES} from '../assets/constants';
import dataFgbg from '../foregroundVsBackground/data/fgbg-uds-example.json';
import {getPreppedNodes} from '../foregroundVsBackground';

const {combined} = dataFgbg;

export default {
    title: 'development/Data',
    component: ResultsJson,
};

export const ExampleFgbgResultsJson = () => {
    const results = {
        ...combined,
        ...{nodes: getPreppedNodes({combined}, 'combined')},
    };

    return (
        <ResultsJson selectedFeatures={SELECTED_FEATURES} results={results} />
    );
};

export const ExamplePlainResultsJson = () => {
    const results = {
        ...combined,
    };

    return (
        <ResultsJson selectedFeatures={SELECTED_FEATURES} results={results} />
    );
};
