import React, {useState, useContext, useEffect} from 'react';
import {QueryContext} from '../context/QueryContext.react';
import {TkgHeader} from './TkgHeader';
import {TkgTabs} from './TkgTabs';
import {OptionsMenu} from './OptionsMenu';

export const App = (props) => {
    const {result, error, timeRangeEncodings, versionInfo, onQuery} = props;

    const [currentQuery, setCurrentQuery] = useState();

    const queryState = useContext(QueryContext);
    const {updateQuery, updateQueryHistory} = queryState;

    useEffect(() => {
        if (error && error.message) {
            console.warn(error);
            updateQuery({key: 'graph', error});
        } else {
            updateQuery(result || {});

            if (currentQuery) {
                updateQueryHistory(currentQuery);
            }
        }

        setCurrentQuery(undefined);
    }, [result, error]);

    const handleSubmitQuery = (query) => {
        if (onQuery) {
            onQuery(query);
            setCurrentQuery(query.cql);
        }
    };

    return (
        <div className="app">
            <TkgHeader versionInfo={versionInfo}>
                <OptionsMenu />
            </TkgHeader>
            <TkgTabs
                timeRangeEncodings={timeRangeEncodings}
                onSubmitQuery={handleSubmitQuery}
            />
        </div>
    );
};
