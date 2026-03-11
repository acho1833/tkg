import React from 'react';
import {PlotlyBaseChart} from '../../PlotlyBaseChart.react';

const layout = {
    margin: {l: 0, r: 0, b: 0, t: 0},
    width: 500,
    height: 500,
};

export const HierarchyGraph = (props) => {
    const {graph, size} = props;
    const updatedLayout = {...layout, ...size};
    const composedGraph = {data: [graph], layout: updatedLayout};

    return (
        <div className="hierarchy-graph">
            <PlotlyBaseChart
                graph={composedGraph}
                className="hierarchy-chart"
            />
        </div>
    );
};
