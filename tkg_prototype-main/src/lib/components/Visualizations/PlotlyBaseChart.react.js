import React, {useRef, useState, useEffect} from 'react';
import Plot from 'react-plotly.js';

export const PlotlyBaseChart = (props) => {
    const {graph, className} = props;
    const plotRef = useRef(null);

    // Track data for adjustment
    const [data, setData] = useState([]);

    // Initialize component with the given initial data and determine ranges
    useEffect(() => {
        if (graph.data.length > 0) {
            setData(graph.data);
        }
    }, [graph.data]);

    return (
        <div className={`plotly-base-chart${className ? ` ${className}` : ''}`}>
            <Plot
                ref={plotRef} // Attach ref to the Plot component
                data={data}
                layout={graph.layout}
                config={{
                    displaylogo: false,
                    modeBarButtonsToRemove: [
                        'toImage',
                        'lasso2d',
                        'resetScale2d',
                        'resetViews',
                        'sendDataToCloud',
                        'toggleSpikelines',
                        'resetViewMapbox',
                    ],
                }}
            />
        </div>
    );
};
