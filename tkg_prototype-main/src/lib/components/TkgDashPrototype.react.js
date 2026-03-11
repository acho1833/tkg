import React, {useCallback, useState, useEffect} from 'react';
import {v4 as uuidv4} from 'uuid';
import PropTypes from 'prop-types';
import {GraphProvider} from '../context/GraphProvider.react';
import {QueryProvider} from '../context/QueryProvider.react';
import {TabsProvider} from '../context/TabsProvider.react';
import {App} from './App.react';

import '@blueprintjs/core/lib/css/blueprint.css';
import './tkgDashPrototype.css';

const TkgDashPrototype = (props) => {
    const {
        id,
        result,
        error,
        timeRangeEncodings,
        savedQueries,
        versionInfo,
        setProps,
    } = props;

    const [queryResult, setQueryResult] = useState({});

    useEffect(() => {
        if (setProps) {
            setProps({loadSavedQueriesTrigger: true});
        }
    }, []);

    useEffect(() => {
        setQueryResult(result);
    }, [result]);

    const handleQuery = useCallback(
        (query) => {
            if (setProps && query && query.cql) {
                const preppedQuery = {...query, ...{id: uuidv4()}};
                setProps({query: preppedQuery});
            }
        },
        [setProps]
    );

    const handleUpdateQueryHistory = useCallback(
        (queries) => {
            if (setProps) {
                setProps({updatedQueries: queries});
            }
        },
        [setProps]
    );

    return (
        <div id={id} className="tkg-prototype">
            <GraphProvider>
                <QueryProvider
                    queryData={savedQueries}
                    onUpdateQueryHistory={handleUpdateQueryHistory}
                >
                    <TabsProvider>
                        <App
                            result={queryResult}
                            error={error}
                            timeRangeEncodings={timeRangeEncodings}
                            versionInfo={versionInfo}
                            onQuery={handleQuery}
                        />
                    </TabsProvider>
                </QueryProvider>
            </GraphProvider>
        </div>
    );
};

TkgDashPrototype.defaultProps = {};

TkgDashPrototype.propTypes = {
    /**
     * The ID used to identify this component in Dash callbacks.
     */
    id: PropTypes.string,

    /**
     * The query to run to load date from the database.
     */
    query: PropTypes.shape({
        cql: PropTypes.string,
        type: PropTypes.string,
        key: PropTypes.string,
    }),

    /**
     * Data from query.
     */
    result: PropTypes.shape({
        data: PropTypes.any,
        key: PropTypes.string,
    }),

    /**
     * Error message if running the query fails.
     */
    error: PropTypes.shape({
        message: PropTypes.any,
        key: PropTypes.string,
    }),

    /**
     * Information for the encoding the DatePicker
     */
    timeRangeEncodings: PropTypes.arrayOf(
        PropTypes.shape({
            date: PropTypes.string,
            hour: PropTypes.number,
            count: PropTypes.number,
        })
    ),

    /**
     * A list of saved queries
     */
    savedQueries: PropTypes.arrayOf(PropTypes.string),

    /**
     * Updated queries list to save to file
     */
    updatedQueries: PropTypes.arrayOf(PropTypes.string),

    /**
     * Triggers loading the saved queries from file
     */
    loadSavedQueriesTrigger: PropTypes.bool,

    /**
     * App version info
     */
    versionInfo: PropTypes.string,

    /**
     * Dash-assigned callback that should be called to report property changes
     * to Dash, to make them available for callbacks.
     */
    setProps: PropTypes.func,
};

export default TkgDashPrototype;
