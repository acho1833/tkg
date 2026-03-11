import React, {useState, useEffect} from 'react';
import {QuerySection} from './QuerySection.react';
// import {FeaturesSelect} from './FeaturesSelect';
// import {ResultsTable} from './ResultsTable';
import {ResultsJson} from './ResultsJson';

import './queryTab.css';

// NOTE: Commented-out stuff in this file is left in because we might end up
// restoring the feature selects and results table in the Query and Data tab at some point.
export const QueryTab = (props) => {
    const {
        query,
        results,
        queryLoaded,
        runningQuery,
        graphQueryError,
        onQueryChange,
        onRunQuery,
    } = props;

    // const [selectedFeatures, setSelectedFeatures] = useState([]);

    const [features, setFeatures] = useState({});

    useEffect(() => {
        if (results) {
            const nodeTypes = {};

            results.nodes.forEach((node) => {
                if (!nodeTypes[node._label]) {
                    nodeTypes[node._label] = Object.keys(node).reduce(
                        (previousValue, currentValue) => {
                            if (
                                !['id', '_id', '_label'].includes(currentValue)
                            ) {
                                previousValue.push({
                                    label: currentValue,
                                    checked: true,
                                });
                            }
                            return previousValue;
                        },
                        []
                    );
                }
            });

            setFeatures(nodeTypes);
        }
    }, [results]);

    const handleSelectedFeatures = (features) => {
        setFeatures(features);
    };

    return (
        <div className="query-tab vis-dialog-tab">
            <QuerySection
                query={query}
                queryLoaded={queryLoaded}
                runningQuery={runningQuery}
                graphQueryError={graphQueryError}
                onQueryChange={onQueryChange}
                onRunQuery={onRunQuery}
            />
            <ResultsJson results={queryLoaded && results} />
            {/* <FeaturesSelect
                results={results}
                selectedFeatures={features}
                onSelect={handleSelectedFeatures}
            />
            <ResultsTable
                nodes={results && results.nodes}
                selectedFeatures={features}
            /> */}
        </div>
    );
};
