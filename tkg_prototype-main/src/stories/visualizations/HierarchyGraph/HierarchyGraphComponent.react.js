import React from 'react';
import {HierarchyGraph} from '../../../lib/components/Visualizations/HierarchyVisualization/HierarchyGraph';
import {convertToHierarchicalData} from '../../../lib/components/Visualizations/HierarchyVisualization';
import {
    constructTimeRangeAwareUDS,
    getColumnAndField,
} from '../../../lib/utils';
import {ICICLE, BASE_SIZE} from '../../../lib/components/constants';
import {FOREGROUND_BACKGROUND} from '../../../lib/components/ForegroundVsBackground/constants';
import {updateOrdering, maybeAddOrdering} from '..';
import {config} from '.';

const SIZE = {height: BASE_SIZE, width: BASE_SIZE};

const LAYOUT = {
    margin: {l: 0, r: 0, b: 0, t: 0},
    ...SIZE,
};

const getGraph = (graphData, type) => {
    const graph = {...graphData, type};
    return graph;
};

const getHierarchyGraph = (args, graphType, data) => {
    const {
        timeRange,
        ordering_0,
        ordering_0_granularity,
        ordering_1,
        ordering_1_granularity,
        ordering_2,
        ordering_2_granularity,
        aggBy,
        aggHow,
        foregroundBackground,
    } = args;

    const ordering = [];

    maybeAddOrdering(ordering, 0, foregroundBackground, FOREGROUND_BACKGROUND);
    updateOrdering(ordering, ordering_0, ordering_0_granularity);

    maybeAddOrdering(ordering, 1, foregroundBackground, FOREGROUND_BACKGROUND);
    updateOrdering(ordering, ordering_1, ordering_1_granularity);

    maybeAddOrdering(ordering, 2, foregroundBackground, FOREGROUND_BACKGROUND);
    updateOrdering(ordering, ordering_2, ordering_2_granularity);

    maybeAddOrdering(ordering, 3, foregroundBackground, FOREGROUND_BACKGROUND);

    const {column, field} = getColumnAndField(aggBy);

    const updatedConfig = {
        ...config,
        ...{
            ordering,
            aggHow,
            aggBy: {
                column,
                field,
                id: aggBy,
                value: aggBy,
            },
        },
    };

    const newUDS = constructTimeRangeAwareUDS(data, timeRange);

    const convertedData = convertToHierarchicalData(newUDS, updatedConfig);

    convertedData.ids.shift();
    convertedData.labels.shift();
    convertedData.parents.shift();
    convertedData.values.shift();

    if (convertedData.type === ICICLE) {
        convertedData.branchvalues = 'total';
    }

    const graph = getGraph(convertedData, graphType);

    return {graph, SIZE, LAYOUT};
};

export const HierarchyGraphComponent = (props) => {
    const {args, type} = props;
    const {data} = args;

    const graph = getHierarchyGraph(args, type, data);

    return (
        <div
            className="hierarchy-graph-component plotly-component"
            style={{display: 'flex', flexDirection: 'column'}}
        >
            <HierarchyGraph {...graph} />
        </div>
    );
};
