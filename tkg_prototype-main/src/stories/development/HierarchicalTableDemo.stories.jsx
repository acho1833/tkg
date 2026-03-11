import React from 'react';
import {createHierarchyFromUDS} from '../../lib/components/Visualizations/HierarchyVisualization/createHierarchicalTable';
import data from './data/query_results_with_date_augmentation.json';

const levels = [
    {
        column: 'resident',
        field: 'FullName',
    },
    {
        column: 'trip',
        field: 'wait_time_start',
        granularity: 'hourOfDay',
    },
];

export default {
    title: 'development/Data',
};

const HierarchyOutput = ({aggHow, aggBy}) => {
    const root = createHierarchyFromUDS(data, levels, aggHow, aggBy);
    return <pre>{JSON.stringify(root, null, 2)}</pre>;
};

export const HierarchicalTableUsingCount = () => <HierarchyOutput />;

export const HierarchicalTableUsingMeanOfWait = () => (
    <HierarchyOutput
        aggHow="mean"
        aggBy={{column: 'trip', field: 'wait_duration_hours'}}
    />
);

export const HierarchicalTableUsingSumOfWait = () => (
    <HierarchyOutput
        aggHow="sum"
        aggBy={{column: 'trip', field: 'wait_duration_hours'}}
    />
);
