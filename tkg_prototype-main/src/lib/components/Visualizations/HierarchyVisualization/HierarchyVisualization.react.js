import React, {useState, memo} from 'react';
import {HierarchyGraph} from './HierarchyGraph';
import {GraphWrapper} from '../../GraphWrapper';
import {useSize} from '../../../hooks/useSize';
import {convertToHierarchicalData} from '.';
import {PREVIEW_SIZE, ICICLE, BASE_SIZE} from '../../constants';
import {graphIsUnchanged, constructTimeRangeAwareUDS} from '../../../utils';

import './hierarchyVisualization.css';

const defaultProps = {
    graph: {
        query: {},
    },
    layout: {
        margin: {l: 0, r: 0, b: 0, t: 0},
        width: 500,
        height: 500,
    },
    size: {height: BASE_SIZE, width: BASE_SIZE},
};

export const HierarchyVisualization = memo((props) => {
    const {tabId, graph, preview, timeRange, onSubmitQuery} = props;
    const {query} = graph;

    const [maximized, setMaximized] = useState(false);

    const size = useSize(
        defaultProps.size,
        {width: PREVIEW_SIZE.width, height: PREVIEW_SIZE.width},
        preview,
        maximized
    );

    const newUDS = constructTimeRangeAwareUDS(query.data, timeRange);

    const convertedData = convertToHierarchicalData(newUDS, graph.config);

    if (query.data) {
        convertedData.ids.shift();
        convertedData.labels.shift();
        convertedData.parents.shift();
        convertedData.values.shift();

        if (convertedData.type === ICICLE) {
            convertedData.branchvalues = 'total';
        }
    }

    const updatedProps = {
        ...defaultProps,
        ...{graph: convertedData, size},
    };

    const toggleMaximize = () => {
        setMaximized((prev) => !prev);
    };

    return (
        <div className="hierarchy-visualization">
            <GraphWrapper
                tabId={tabId}
                graph={graph}
                timeRange={timeRange}
                preview={preview}
                maximized={maximized}
                onSubmitQuery={onSubmitQuery}
                onMaximize={toggleMaximize}
            >
                {graph.config &&
                    graph.config.ordering &&
                    graph.config.ordering.length && (
                        <HierarchyGraph {...updatedProps} />
                    )}
            </GraphWrapper>
        </div>
    );
}, graphIsUnchanged);
