import React, {useState, useEffect, useCallback, useContext} from 'react';
import {Dialog, Tabs, Tab, ProgressBar} from '@blueprintjs/core';
import {FontAwesomeIcon as Icon} from '@fortawesome/react-fontawesome';
import {faArrowRight} from '@fortawesome/free-solid-svg-icons';
import {QueryTab, VisualizationsTab} from './DialogTabs';
import {QueryContext} from '../../context/QueryContext.react';
import {GraphContext} from '../../context/GraphContext.react';
import {
    GRAPH_TYPE,
    VIS_TYPE,
    GRAPH_TYPE_VALUES,
    TIME_RANGE,
} from '../constants';

import './visDialog.css';

const DEFAULT_QUERY = {
    cypher: '',
};

const GRAPH = 'graph';
const NEW = 'new';
const EDIT = 'edit';
const QUERY_AND_DATA = 'query-and-data';
const VIS_OPTIONS = 'vis-options';

export const VisDialog = (props) => {
    const {
        tabId,
        timeRange,
        showDialog,
        currentGraph,
        onUpdateShowDialog,
        onSubmitQuery,
        onClose,
    } = props;

    const [activeTab, setActiveTab] = useState(QUERY_AND_DATA);
    const [query, setQuery] = useState(DEFAULT_QUERY);
    const [queryLoaded, setQueryLoaded] = useState(false);
    const [runningQuery, setRunningQuery] = useState(false);
    const [selectedVisualization, setSelectedVisualization] = useState();
    const [visConfig, setVisConfig] = useState(
        (currentGraph && currentGraph.config) || {}
    );
    const [mode, setMode] = useState(NEW);

    const queryState = useContext(QueryContext) || {};
    const {
        graphQuery,
        graphQueryError,
        clearQuery,
        featureOptions,
        continuousOptions,
        temporalOptions,
        granularTemporalOptions,
        nonTemporalOptions,
        temporalOptionsByNode,
        allOptionsByNode,
        updateQuery,
    } = queryState;

    const graphState = useContext(GraphContext) || {};
    const {selectGraph} = graphState;

    useEffect(() => {
        if (showDialog) {
            setActiveTab(QUERY_AND_DATA);
            if (!currentGraph || !currentGraph.query) {
                setQuery(DEFAULT_QUERY);
            } else {
                setQuery(currentGraph.query);
            }
            setSelectedVisualization(undefined);
            setVisConfig({});
            setMode(NEW);
        }
    }, [showDialog]);

    useEffect(() => {
        if (currentGraph) {
            const editCheck =
                currentGraph && currentGraph.config
                    ? VIS_OPTIONS
                    : QUERY_AND_DATA;

            setActiveTab(editCheck);
            setQuery(currentGraph.query);
            setSelectedVisualization({id: currentGraph.type});
            setVisConfig(currentGraph.config);
            setMode(EDIT);
            setQueryLoaded(true);

            if (editCheck === QUERY_AND_DATA) {
                setRunningQuery(true);
                // This on submit query is what makes its way all the way back to the neo4j db
                // this is what should not run when edit is clicked
                onSubmitQuery({
                    cql: currentGraph.query.cypher,
                    type: GRAPH,
                    key: GRAPH,
                });
            } else {
                // but then the feature options, temporal options etc
                // need to be calculated again - without rerunning the query
                currentGraph.query['key'] = 'graph';
                updateQuery(currentGraph.query);
            }
        }

        if (onUpdateShowDialog) {
            onUpdateShowDialog(!!currentGraph);
        }
    }, [currentGraph]);

    const handleClose = () => {
        if (onClose) {
            onClose();
            clearQuery(GRAPH);
            setRunningQuery(false);
        }
    };

    const selectTab = (id) => {
        setActiveTab(id);
    };

    useEffect(() => {
        setQuery((prev) => {
            const updatedQuery = {...prev};
            updatedQuery.data = graphQuery && graphQuery.data;
            return updatedQuery;
        });

        const isLoaded = !!(
            graphQuery &&
            graphQuery.data &&
            query &&
            query.cypher
        );
        setQueryLoaded(isLoaded);

        if (isLoaded && runningQuery) {
            setRunningQuery(false);
        }
    }, [graphQuery]);

    useEffect(() => {
        if (graphQueryError && graphQueryError.message && runningQuery) {
            setRunningQuery(false);
        }
    }, [graphQueryError]);

    const handleRunQuery = useCallback(() => {
        setRunningQuery(true);
        setQueryLoaded(false);
        // preserve the graph sub-type - need to do this OR strip out vis type as well
        // was going into a weird mode when only vis type was selected
        const tempConfig =
            currentGraph && currentGraph.config && currentGraph.config.graphType
                ? {graphType: currentGraph.config.graphType}
                : {};
        setVisConfig(tempConfig);
        onSubmitQuery({cql: query.cypher, type: GRAPH, key: GRAPH});
    }, [query, onSubmitQuery]);

    const handleQueryChange = (evt) => {
        const value = evt.target.value;
        setQuery((prev = {}) => {
            return {...prev, cypher: value};
        });
    };

    const configTimeRange =
        timeRange ||
        (currentGraph && currentGraph.config
            ? currentGraph.config[TIME_RANGE]
            : undefined);

    const handleConfig = useCallback(
        (config = {}) => {
            const updatedConfig = {...config};
            if (!updatedConfig[TIME_RANGE] && configTimeRange) {
                updatedConfig[TIME_RANGE] = configTimeRange;
            }
            setVisConfig(updatedConfig);
        },
        [configTimeRange]
    );

    const handleVisualization = useCallback(
        (value) => {
            const graphType = value.option;

            if (graphType) {
                setSelectedVisualization(value.item);

                if (visConfig && visConfig[VIS_TYPE] === value.item.id) {
                    // If the vis type didn't change, preserve the existing config

                    setVisConfig({
                        ...visConfig,
                        ...{[GRAPH_TYPE]: graphType},
                    });
                } else {
                    // If the vis type changed, start a new config
                    setVisConfig({
                        [VIS_TYPE]: value.item.id,
                        [GRAPH_TYPE]: graphType,
                    });
                }
            } else {
                // No vis type because the graph type is the vis type
                setSelectedVisualization(value);
                setVisConfig({
                    [GRAPH_TYPE]: value,
                });
            }
        },
        [visConfig]
    );

    const handleGraph = useCallback(
        (graph) => {
            let updatedGraph;

            if (graph) {
                // If the graph name is still the default (one of the graph type values),
                // set it to the graph type in the config. But if the user renamed the graph,
                // don't overwrite the name
                const graphName = GRAPH_TYPE_VALUES.includes(graph.name)
                    ? visConfig[GRAPH_TYPE].value
                    : graph.name;

                updatedGraph = {
                    ...graph,
                    ...{query},
                    ...{type: selectedVisualization.id, config: visConfig},
                    ...{name: graphName},
                };
            } else {
                updatedGraph = {
                    query,
                    type: selectedVisualization.id,
                    config: visConfig,
                    name: visConfig[GRAPH_TYPE].value,
                    tabId: tabId,
                };
            }

            selectGraph(updatedGraph);
            handleClose();
        },
        [selectedVisualization, visConfig, query, tabId]
    );

    const handleNextStep = () => {
        setActiveTab(VIS_OPTIONS);
    };

    const title = `${mode === NEW ? 'New' : 'Edit'} Visualization`;

    return (
        <Dialog
            key={showDialog ? 1 : 0}
            className="vis-dialog"
            isOpen={showDialog}
            onClose={handleClose}
            title={title}
            canOutsideClickClose={false}
        >
            {runningQuery && <ProgressBar />}
            <div className="vis-dialog-body">
                <Tabs onChange={selectTab} selectedTabId={activeTab}>
                    <Tab
                        id={QUERY_AND_DATA}
                        title="Query and Data"
                        panel={
                            <QueryTab
                                query={query}
                                results={graphQuery && graphQuery.data}
                                runningQuery={runningQuery}
                                queryLoaded={queryLoaded}
                                graphQueryError={graphQueryError}
                                onRunQuery={handleRunQuery}
                                onQueryChange={handleQueryChange}
                            />
                        }
                    />
                    <Tab
                        id={VIS_OPTIONS}
                        title="Visualization Options"
                        disabled={!queryLoaded}
                        panel={
                            <VisualizationsTab
                                noData={!queryLoaded}
                                timeRange={timeRange}
                                config={visConfig}
                                query={query}
                                runningQuery={runningQuery}
                                featureOptions={featureOptions}
                                continuousOptions={continuousOptions}
                                temporalOptions={temporalOptions}
                                granularTemporalOptions={
                                    granularTemporalOptions
                                }
                                nonTemporalOptions={nonTemporalOptions}
                                temporalOptionsByNode={temporalOptionsByNode}
                                allOptionsByNode={allOptionsByNode}
                                selectedVisualization={selectedVisualization}
                                sectionTitle={title}
                                onSelectVisualization={handleVisualization}
                                onConfig={handleConfig}
                            />
                        }
                    />
                </Tabs>
            </div>
            <div className="vis-dialog-footer">
                <div className="footer-actions">
                    {activeTab === QUERY_AND_DATA && (
                        <button
                            className={`tkg-button${!queryLoaded ? ' disabled' : ''}`}
                            onClick={handleNextStep}
                            disabled={!queryLoaded}
                        >
                            <div>Next Step</div>
                            <Icon icon={faArrowRight} />
                        </button>
                    )}
                    {activeTab === VIS_OPTIONS && (
                        <button
                            className={`tkg-button${!selectedVisualization ? ' disabled' : ''}`}
                            onClick={() => {
                                handleGraph(currentGraph);
                            }}
                            disabled={!selectedVisualization || !queryLoaded}
                        >
                            <div>{`${mode === NEW ? 'Show' : 'Update'} Visualization`}</div>
                        </button>
                    )}
                </div>
            </div>
        </Dialog>
    );
};
