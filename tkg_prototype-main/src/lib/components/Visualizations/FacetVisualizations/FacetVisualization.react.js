import React, {useState, useMemo} from 'react';
import {GraphWrapper} from '../../GraphWrapper';
import {useSize} from '../../../hooks/useSize';
import {
    PREVIEW_SIZE,
    X_AXIS,
    Y_AXIS,
    AGG_BY,
    AGG_HOW,
    BASE_SIZE,
} from '../../constants';
import {constructTimeRangeAwareUDS} from '../../../utils';
import {PlotlyBaseChart} from '../PlotlyBaseChart.react';
import {udsToHeatmap, propHasValue} from '.';

export const FacetVisualization = (props) => {
    const {graph, preview, timeRange, onSubmitQuery} = props;
    const {query, config} = graph;

    const [maximized, setMaximized] = useState(false);

    const size = useSize(
        {height: BASE_SIZE, width: 800},
        {width: PREVIEW_SIZE.width, height: PREVIEW_SIZE.width},
        preview,
        maximized
    );

    const showGraph =
        propHasValue(config, X_AXIS) &&
        propHasValue(config, Y_AXIS) &&
        propHasValue(config, AGG_BY) &&
        config[AGG_HOW];

    const convertedData = useMemo(() => {
        const newUDS = constructTimeRangeAwareUDS(query.data, timeRange);
        return showGraph && udsToHeatmap(newUDS, config);
    }, [
        showGraph,
        JSON.stringify(timeRange),
        JSON.stringify(query.data),
        JSON.stringify(props.graph.config),
    ]);

    if (convertedData && convertedData.hasOwnProperty('layout')) {
        convertedData.layout.width = size.width;
        convertedData.layout.height = size.height;
    }

    const toggleMaximize = () => {
        setMaximized((prev) => !prev);
    };

    return (
        <div className={`facet-visualization`}>
            <GraphWrapper
                graph={graph}
                timeRange={timeRange}
                preview={preview}
                maximized={maximized}
                onSubmitQuery={onSubmitQuery}
                onMaximize={toggleMaximize}
            >
                {config && showGraph && (
                    <PlotlyBaseChart
                        graph={convertedData}
                        className="heatmap-scatterplot"
                    />
                )}
            </GraphWrapper>
        </div>
    );
};
