import React from 'react';
import {VisualizationSelect} from '../../../selects';
import {
    HypergraphConfig,
    HierarchyVisConfig,
    GraphVisConfig,
    ParallelPlotsConfig,
    BaselineVisConfig,
    FacetVisConfig,
    ScatterplotConfig,
    BarChartConfig,
} from '../../../VisConfigurations';
import {VisPreview} from './VisPreview.react';
import {VisOption} from '../../../VisOption';
import {
    HYPER_GRAPH,
    HIERARCHY_VISUALIZATION,
    GRAPH_VISUALIZATION,
    PARALLEL_PLOT,
    BASELINE_VISUALIZATION,
    GRAPH_TYPE,
    FACET_VISUALIZATION,
    SCATTERPLOT,
    BAR_CHART,
} from '../../../constants';
import {formatDate} from '.';

import './visualizationsTab.css';

export const VisualizationsTab = (props) => {
    const {
        noData,
        timeRange,
        config,
        query,
        runningQuery,
        featureOptions,
        continuousOptions,
        temporalOptions,
        granularTemporalOptions,
        nonTemporalOptions,
        temporalOptionsByNode,
        allOptionsByNode,
        sectionTitle = '',
        selectedVisualization = {},
        onSelectVisualization,
        onConfig,
    } = props;

    if (noData) {
        const message = runningQuery ? (
            <span>The query is running. It may take a few moments...</span>
        ) : (
            <div className="no-data-message">
                Run a query in the <strong>Query and Data</strong> tab to get
                visualization options.
            </div>
        );

        return (
            <div className="visualizations-tab vis-dialog-tab">
                <div className="no-data-message">{message}</div>
            </div>
        );
    }

    let renderedConfiguration = undefined;

    switch (selectedVisualization.id) {
        case HYPER_GRAPH: {
            renderedConfiguration = (
                <HypergraphConfig
                    featureOptions={featureOptions}
                    temporalOptions={temporalOptions}
                    allOptionsByNode={allOptionsByNode}
                    config={config}
                    onConfig={onConfig}
                />
            );
            break;
        }
        case HIERARCHY_VISUALIZATION: {
            renderedConfiguration = (
                <HierarchyVisConfig
                    featureOptions={featureOptions}
                    continuousOptions={continuousOptions}
                    config={config}
                    onConfig={onConfig}
                />
            );
            break;
        }
        case BASELINE_VISUALIZATION: {
            renderedConfiguration = (
                <BaselineVisConfig
                    temporalOptions={temporalOptions}
                    nonTemporalOptions={nonTemporalOptions}
                    config={config}
                    onConfig={onConfig}
                />
            );
            break;
        }
        case FACET_VISUALIZATION: {
            renderedConfiguration = (
                <FacetVisConfig
                    featureOptions={featureOptions}
                    temporalOptions={temporalOptions}
                    nonTemporalOptions={nonTemporalOptions}
                    continuousOptions={continuousOptions}
                    granularTemporalOptions={granularTemporalOptions}
                    config={config}
                    onConfig={onConfig}
                    query={query}
                />
            );
            break;
        }
        case GRAPH_VISUALIZATION: {
            renderedConfiguration = (
                <GraphVisConfig
                    featureOptions={featureOptions}
                    temporalOptionsByNode={temporalOptionsByNode}
                    continuousOptions={continuousOptions}
                    config={config}
                    onConfig={onConfig}
                />
            );
            break;
        }
        case PARALLEL_PLOT: {
            renderedConfiguration = (
                <ParallelPlotsConfig
                    featureOptions={featureOptions}
                    continuousOptions={continuousOptions}
                    nonTemporalOptions={nonTemporalOptions}
                    granularTemporalOptions={granularTemporalOptions}
                    config={config}
                    onConfig={onConfig}
                />
            );
            break;
        }
        case SCATTERPLOT: {
            renderedConfiguration = (
                <ScatterplotConfig
                    featureOptions={featureOptions}
                    continuousOptions={continuousOptions}
                    nonTemporalOptions={nonTemporalOptions}
                    granularTemporalOptions={granularTemporalOptions}
                    config={config}
                    onConfig={onConfig}
                />
            );
            break;
        }
        case BAR_CHART: {
            renderedConfiguration = (
                <BarChartConfig
                    featureOptions={featureOptions}
                    continuousOptions={continuousOptions}
                    nonTemporalOptions={nonTemporalOptions}
                    granularTemporalOptions={granularTemporalOptions}
                    config={config}
                    onConfig={onConfig}
                />
            );
            break;
        }
        case undefined: {
            break;
        }
        default: {
            console.warn(
                `No configuration options found for ${selectedVisualization.id}`
            );
        }
    }

    return (
        <div className="visualizations-tab vis-dialog-tab">
            <div className="tab-section">
                <div className="section-header">
                    <div>{sectionTitle}</div>
                    {/* Note: we may still implement the save-vis and select-saved-vis features, so keeping these buttons commented-out for now. */}
                    {/* <div className="buttons">
                        <button className={`tkg-button disabled`}>
                            <div>Select Saved Visualization</div>
                            <Icon icon={faFloppyDisk} />
                        </button>
                        <button className={`tkg-button`}>
                            <div>Save Visualization</div>
                            <Icon icon={faFloppyDisk} />
                        </button>
                    </div> */}
                </div>
                <div className="visualization-configuration">
                    <VisualizationSelect
                        selectedVisualization={selectedVisualization}
                        selectedGraphType={config && config[GRAPH_TYPE]}
                        onSelect={onSelectVisualization}
                    />
                    {!!renderedConfiguration &&
                        timeRange &&
                        timeRange[0] &&
                        timeRange[1] && (
                            <VisOption
                                label="Timeline"
                                className="visualization-select"
                            >
                                <span>{formatDate(timeRange[0])}</span>
                                <span>to</span>
                                <span>{formatDate(timeRange[1])}</span>
                            </VisOption>
                        )}
                    {renderedConfiguration}
                </div>
                {selectedVisualization.id && (
                    <VisPreview
                        preview={{
                            query,
                            type: selectedVisualization.id,
                            config,
                            name: '',
                        }}
                    />
                )}
            </div>
        </div>
    );
};
