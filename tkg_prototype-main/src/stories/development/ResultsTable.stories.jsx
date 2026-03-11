import React from 'react';

import {ResultsTable} from '../../lib/components/VisDialog/DialogTabs/QueryTab/ResultsTable';

import {results} from './data/results';
import {SELECTED_FEATURES} from '../assets/constants';

export default {
    title: 'development/Data',
    component: ResultsTable,
};

const props = {nodes: results.nodes, selectedFeatures: SELECTED_FEATURES};

export const ExampleResultsTable = () => (
    <div>
        <ResultsTable {...props} />
    </div>
);
