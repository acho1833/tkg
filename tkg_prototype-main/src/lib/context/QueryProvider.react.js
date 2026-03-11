import React, {useState, useEffect, useCallback} from 'react';
import {v4 as uuidv4} from 'uuid';
import {QueryContext} from './QueryContext.react';
import {
    getContinuousOptions,
    getFeatureOptions,
    getTemporalOptions,
    getGranularTemporalOptions,
    getNonTemporalOptions,
    getTemporalOptionsByNode,
    getAllOptionsByNode,
} from '../utils';
import {getQueriesList} from '.';

const NO_QUERY = {data: undefined};
const NO_ERROR = {message: ''};

export const QueryProvider = (props) => {
    const {queryData, onUpdateQueryHistory, children} = props;

    const queryDataList = Array.isArray(queryData) ? queryData : [];

    const [savedQueries, setSavedQueries] = useState([]);
    const [graphQuery, setGraphQuery] = useState({...NO_QUERY});
    const [schemaQuery, setSchemaQuery] = useState({...NO_QUERY});
    const [schemaTypesQuery, setSchemaTypesQuery] = useState({...NO_QUERY});
    const [graphQueryError, setGraphQueryError] = useState({...NO_ERROR});
    const [schemaQueryError, setSchemaQueryError] = useState({...NO_ERROR});
    const [schemaTypesQueryError, setSchemaTypesQueryError] = useState({
        ...NO_ERROR,
    });

    const [featureOptions, setFeatureOptions] = useState([]);
    const [temporalOptions, setTemporalOptions] = useState([]);
    const [granularTemporalOptions, setGranularTemporalOptions] = useState([]);
    const [nonTemporalOptions, setNonTemporalOptions] = useState([]);
    const [temporalOptionsByNode, setTemporalOptionsByNode] = useState({});
    const [allOptionsByNode, setAllOptionsByNode] = useState({});
    const [continuousOptions, setContinuousOptions] = useState([]);

    useEffect(() => {
        const queryList = getQueriesList(queryDataList);

        const queries = queryList.map((info) => ({
            id: uuidv4(),
            value: info.value,
            options: info.options.map((option) => {
                return {
                    id: uuidv4(),
                    value: option.value,
                };
            }),
        }));

        setSavedQueries(queries);
    }, [queryDataList]);

    const updateQuery = (result) => {
        switch (result.key) {
            case 'graph': {
                if (result.error) {
                    setGraphQueryError(result.error);
                } else {
                    // TODO: Is result.data the UDS?
                    // can we process the scatterplot filter list here for node property values
                    setGraphQuery(result);
                    setFeatureOptions(getFeatureOptions(result.data));
                    setContinuousOptions(getContinuousOptions(result.data));
                    setTemporalOptions(getTemporalOptions(result.data));
                    setGranularTemporalOptions(
                        getGranularTemporalOptions(result.data)
                    );
                    setNonTemporalOptions(getNonTemporalOptions(result.data));
                    setTemporalOptionsByNode(
                        getTemporalOptionsByNode(result.data)
                    );
                    setAllOptionsByNode(getAllOptionsByNode(result.data));
                    setGraphQueryError({...NO_ERROR});
                }
                break;
            }
            case 'schemaQuery': {
                if (result.data) {
                    setSchemaQuery(result);
                } else if (result.error) {
                    setSchemaQueryError(result);
                }
                break;
            }
            case 'schemaTypesQuery': {
                if (result.data) {
                    setSchemaTypesQuery(result);
                } else if (result.error) {
                    setSchemaTypesQueryError(result);
                }
                break;
            }
            default: {
                // no action
            }
        }
    };

    const updateQueryHistory = useCallback(
        (currentQuery) => {
            if (currentQuery) {
                const inList = queryDataList.includes(currentQuery);

                if (!inList) {
                    const updatedQueries = [currentQuery, ...queryDataList];
                    onUpdateQueryHistory(updatedQueries);
                }
            }
        },
        [savedQueries, queryDataList, onUpdateQueryHistory]
    );

    const clearQuery = (key) => {
        updateQuery({...{key}, ...NO_QUERY});
    };

    const clearQueryError = () => {
        setGraphQueryError({...NO_ERROR});
    };

    return (
        <QueryContext.Provider
            value={{
                savedQueries,
                graphQuery,
                schemaQuery,
                schemaTypesQuery,
                graphQueryError,
                schemaQueryError,
                schemaTypesQueryError,
                featureOptions,
                temporalOptions,
                granularTemporalOptions,
                nonTemporalOptions,
                temporalOptionsByNode,
                allOptionsByNode,
                continuousOptions,
                updateQuery,
                clearQuery,
                clearQueryError,
                updateQueryHistory,
            }}
        >
            {children}
        </QueryContext.Provider>
    );
};
