import React, {useState, useEffect, useCallback, useContext} from 'react';
import {faDatabase} from '@fortawesome/free-solid-svg-icons';
import {FontAwesomeIcon as Icon} from '@fortawesome/react-fontawesome';
import {QueryContext} from '../../../../context/QueryContext.react';
import {SavedQueries} from './SavedQueries';
import {debounce} from '../../../../utils';

export const QuerySection = (props) => {
    const {query, runningQuery, graphQueryError, onQueryChange, onRunQuery} =
        props;

    const [currentQuery, setCurrentQuery] = useState('');
    const [queryChangedTrigger, setQueryChangedTrigger] = useState(0);
    const [queryReady, setQueryReady] = useState(false);

    const queryState = useContext(QueryContext);
    const {clearQueryError} = queryState;

    useEffect(() => {
        if (query.cypher !== currentQuery) {
            setCurrentQuery(query.cypher);
            setQueryReady(true);
        }
    }, [query]);

    useEffect(() => {
        if (query.cypher !== currentQuery) {
            setQueryChangedTrigger((prev) => prev + 1);
            setQueryReady(true);
        }
    }, [currentQuery]);

    useEffect(() => {
        if (!runningQuery) {
            setQueryChangedTrigger(0);
            setQueryReady(false);
        }
    }, [runningQuery]);

    const handleQueryChange = useCallback(
        (value) => {
            if (query.cypher !== value) {
                if (onQueryChange) {
                    const payload = {target: {value}};
                    onQueryChange(payload);
                    setQueryChangedTrigger((prev) => prev + 1);
                    clearQueryError();
                }
            }
        },
        [query]
    );

    const debouncedQueryChange = debounce(handleQueryChange, 500);

    const handleQuery = (evt) => {
        setCurrentQuery(evt.target.value);
        debouncedQueryChange(evt.target.value);
    };

    const preventSubmit = !query.cypher || runningQuery || !queryReady;

    return (
        <div className="query-section">
            <div className="query-options">
                <div className="query-header">
                    <div className="query-section-title">New Query</div>
                    <div className="query-actions">
                        <SavedQueries
                            disabled={runningQuery}
                            currentQuery={currentQuery}
                            queryChangedTrigger={queryChangedTrigger}
                            onSelect={onQueryChange}
                        />
                        {/* Note: We may still implement the save-query feature later, so keeping this button commented out for now. */}
                        {/* <button
                            className={`tkg-button${!queryLoaded ? ' disabled' : ''}`}
                        >
                            <div>Save Query</div>
                            <Icon icon={faSave} />
                        </button> */}
                        <button
                            className={`tkg-button${preventSubmit ? ' disabled' : ''}`}
                            onClick={onRunQuery}
                            disabled={preventSubmit}
                        >
                            <div>Run Query</div>
                            <Icon icon={faDatabase} />
                        </button>
                    </div>
                </div>
            </div>
            <textarea
                className="query-input"
                value={currentQuery}
                onChange={handleQuery}
                placeholder={`Type a cypher query or select a saved query. Then click Run Query.\n\nQueries are auto-saved when they're run.`}
                autoFocus={true}
            />
            {graphQueryError && graphQueryError.message && (
                <div className="error">{graphQueryError.message}</div>
            )}
        </div>
    );
};
