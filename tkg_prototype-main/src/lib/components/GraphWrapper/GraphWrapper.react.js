import React, {Fragment, useRef} from 'react';
import {GraphHeader} from './GraphHeader';
import {GraphFooter} from './GraphFooter';

import './graphWrapper.css';

export const GraphWrapper = (props) => {
    const {
        tabId,
        graph,
        timeRange,
        preview,
        maximized,
        onSubmitQuery,
        onMaximize,
        children,
    } = props;
    const {query} = graph;

    const content = query && query.data && children;

    const graphRef = useRef();

    const renderedWrapper = preview ? (
        <div className="graph-preview">
            <div>Visualization Preview</div>
            <div className={`preview-container${!!content ? ' loaded' : ''}`}>
                <div className="preview-overlay"></div>
                {content}
            </div>
        </div>
    ) : (
        <div className={`graph-wrapper${maximized ? ' maximized' : ''}`}>
            {query && query.data && (
                <div className="wrapper-inner">
                    <GraphHeader
                        tabId={tabId}
                        graph={graph}
                        timeRange={timeRange}
                        maximized={maximized}
                        graphRef={graphRef}
                        onSubmitQuery={onSubmitQuery}
                        onMaximize={onMaximize}
                    />
                    <Fragment>
                        <div className="graph-contents" ref={graphRef}>
                            {children}
                        </div>
                        <GraphFooter />
                    </Fragment>
                </div>
            )}
        </div>
    );

    return <Fragment>{renderedWrapper}</Fragment>;
};
