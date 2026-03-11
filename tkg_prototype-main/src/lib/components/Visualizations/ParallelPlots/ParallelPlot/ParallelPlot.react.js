import React from 'react';
import {PlotlyBaseChart} from '../../PlotlyBaseChart.react';

export const ParallelPlot = (props) => {
    const {graph} = props;
    const composedGraph = {data: [graph], layout: graph.layout};

    return (
        <div className="parallel-plot">
            <PlotlyBaseChart graph={composedGraph} className="parallel-chart" />
        </div>
    );
};
