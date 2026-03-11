import React, {Fragment} from 'react';
import {BaselineVisualization} from '../Visualizations/BaselineVisualizations';
import {HypergraphComponent} from '../Visualizations/Hypergraph';
import {GraphVisualization} from '../Visualizations/GraphVisualization';
import {HierarchyVisualization} from '../Visualizations/HierarchyVisualization';
import {FacetVisualization} from '../Visualizations/FacetVisualizations';
import {ParallelPlotComponent} from '../Visualizations/ParallelPlots';
import {ScatterplotComponent} from '../Visualizations/ScatterplotVisualization';
import {BarChartComponent} from '../Visualizations/BarCharts';
import {GraphWrapper} from '../GraphWrapper';
import {
    HYPER_GRAPH,
    HIERARCHY_VISUALIZATION,
    GRAPH_VISUALIZATION,
    PARALLEL_PLOT,
    BASELINE_VISUALIZATION,
    FACET_VISUALIZATION,
    SCATTERPLOT,
    BAR_CHART,
    TIME_RANGE,
} from '../constants';

import './graphsPanel.css';
import '../Visualizations/visualizations.css';

export const GraphsPanel = (props) => {
    const {tabId, graphs, preview, onSubmitQuery} = props;

    const renderedGraphs = graphs.map((graph) => {
        const {id, type} = graph;

        const timeRange = graph.config && graph.config[TIME_RANGE];

        if (graph.query && graph.query.data) {
            switch (type) {
                case GRAPH_VISUALIZATION: {
                    return (
                        <GraphVisualization
                            key={id}
                            tabId={tabId}
                            graph={graph}
                            preview={preview}
                            timeRange={timeRange}
                            onSubmitQuery={onSubmitQuery}
                        />
                    );
                }
                case HIERARCHY_VISUALIZATION: {
                    return (
                        <HierarchyVisualization
                            key={id}
                            tabId={tabId}
                            graph={graph}
                            preview={preview}
                            timeRange={timeRange}
                            onSubmitQuery={onSubmitQuery}
                        />
                    );
                }
                case PARALLEL_PLOT: {
                    return (
                        <ParallelPlotComponent
                            key={id}
                            tabId={tabId}
                            graph={graph}
                            preview={preview}
                            timeRange={timeRange}
                            onSubmitQuery={onSubmitQuery}
                        />
                    );
                }
                case HYPER_GRAPH: {
                    return (
                        <HypergraphComponent
                            key={id}
                            tabId={tabId}
                            graph={graph}
                            preview={preview}
                            timeRange={timeRange}
                            onSubmitQuery={onSubmitQuery}
                        />
                    );
                }
                case BASELINE_VISUALIZATION: {
                    return (
                        <BaselineVisualization
                            key={id}
                            tabId={tabId}
                            graph={graph}
                            preview={preview}
                            timeRange={timeRange}
                            onSubmitQuery={onSubmitQuery}
                        />
                    );
                }
                case FACET_VISUALIZATION: {
                    return (
                        <FacetVisualization
                            key={id}
                            graph={graph}
                            preview={preview}
                            timeRange={timeRange}
                            onSubmitQuery={onSubmitQuery}
                        />
                    );
                }
                case SCATTERPLOT: {
                    return (
                        <ScatterplotComponent
                            key={id}
                            tabId={tabId}
                            graph={graph}
                            preview={preview}
                            timeRange={timeRange}
                            onSubmitQuery={onSubmitQuery}
                        />
                    );
                }
                case BAR_CHART: {
                    return (
                        <BarChartComponent
                            key={id}
                            tabId={tabId}
                            graph={graph}
                            preview={preview}
                            timeRange={timeRange}
                            onSubmitQuery={onSubmitQuery}
                        />
                    );
                }
                default: {
                    return <Fragment></Fragment>;
                }
            }
        } else {
            return (
                <GraphWrapper
                    key={id}
                    tabId={tabId}
                    graph={graph}
                    preview={preview}
                    timeRange={timeRange}
                ></GraphWrapper>
            );
        }
    });

    return (
        <div className="graphs-panel">
            {!!renderedGraphs.length && renderedGraphs}
        </div>
    );
};
