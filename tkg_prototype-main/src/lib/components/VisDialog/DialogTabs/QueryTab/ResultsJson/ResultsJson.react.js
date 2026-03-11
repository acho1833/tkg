import React from 'react';
import {JsonTable} from './JsonTable.react';

import './resultsJson.css';

export const ResultsJson = (props) => {
    const {results} = props;

    const resultsCount = (results && results.data.length) || 0;

    return (
        <div className="results-json">
            <div className="query-section-title">Data</div>
            <div className="data-table">
                {!results && (
                    <div className="query-section-placeholder">
                        Query must be run to preview data
                    </div>
                )}
                {!!results && <JsonTable results={results} />}
            </div>
            {!!results && (
                <div className="data-stats">
                    <div className="data-stat">
                        <div>Rows:</div>
                        <div>{resultsCount}</div>
                    </div>
                </div>
            )}
        </div>
    );
};
