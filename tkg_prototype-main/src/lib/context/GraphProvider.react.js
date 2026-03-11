import React, {useState, useEffect, useCallback} from 'react';
import {v4 as uuidv4} from 'uuid';
import {GraphContext} from './GraphContext.react';
import {TIME_RANGE} from '../components/constants';
import {getAppDimensions, debounce} from '../utils';
import {getIndexAndList} from '.';

export const GraphProvider = (props) => {
    const {children} = props;

    const [selectedGraphs, setSelectedGraphs] = useState([]);
    const [appDimensions, setAppDimensions] = useState({});

    const handleAppDimensions = () => {
        const dimensions = getAppDimensions();
        setAppDimensions(dimensions);
    };

    const debouncedGetDimensions = debounce(handleAppDimensions, 500);

    useEffect(() => {
        handleAppDimensions();

        window.addEventListener('resize', debouncedGetDimensions);

        return () => {
            window.removeEventListener('resize', debouncedGetDimensions);
        };
    }, []);

    const updateSelectedGraphs = (selections) => {
        setSelectedGraphs(selections);
    };

    const removeGraph = useCallback(
        (id) => {
            const {index, list: selections} = getIndexAndList(
                id,
                selectedGraphs
            );

            if (index > -1) {
                selections.splice(index, 1);
                updateSelectedGraphs(selections);
            }
        },
        [selectedGraphs]
    );

    const selectGraph = (graph) => {
        setSelectedGraphs((prev) => {
            const {index, list: selections} = getIndexAndList(graph.id, prev);

            if (graph.id) {
                if (index > -1) {
                    selections[index] = graph;
                }
            } else {
                const id = uuidv4();
                selections.push({...graph, id});
            }
            return selections;
        });
    };

    const updateGraphProp = useCallback(
        (id, value, prop) => {
            setSelectedGraphs((prev) => {
                const {index, list: selections} = getIndexAndList(
                    id,
                    selectedGraphs
                );

                if (index > -1) {
                    selections[index][prop] = value;
                }

                return selections;
            });
        },
        [selectedGraphs]
    );

    const copyTabGraphs = (newTabId, oldTabId) => {
        setSelectedGraphs((prev) => {
            let updatedGraphs = prev;

            const tabGraphs = prev.filter((graph) => graph.tabId == oldTabId);

            if (tabGraphs.length) {
                const graphsCopy = structuredClone(tabGraphs);

                graphsCopy.forEach((graph) => {
                    graph.tabId = newTabId;
                    graph.id = uuidv4();
                });

                updatedGraphs = [...prev, ...graphsCopy];
            }

            return updatedGraphs;
        });
    };

    const removeTabGraphs = (id) => {
        setSelectedGraphs((prev) => {
            const tabGraphs = prev.filter((graph) => graph.tabId !== id);
            return tabGraphs;
        });
    };

    const updateGraphs = (graphs) => {
        setSelectedGraphs(graphs);
    };

    const updateGraphsTimeRange = (tabId, timeRange) => {
        setSelectedGraphs((prev) => {
            const tabGraphs = prev.map((graph) => {
                if (graph.tabId == tabId) {
                    graph.config = {
                        ...graph.config,
                        ...{[TIME_RANGE]: timeRange},
                    };
                }

                return graph;
            });

            return tabGraphs;
        });
    };

    return (
        <GraphContext.Provider
            value={{
                selectedGraphs,
                appDimensions,
                selectGraph,
                removeGraph,
                updateGraphProp,
                copyTabGraphs,
                removeTabGraphs,
                updateGraphs,
                updateGraphsTimeRange,
            }}
        >
            {children}
        </GraphContext.Provider>
    );
};
