import React, {useCallback, useContext} from 'react';
import {Button} from '@blueprintjs/core';
import {FontAwesomeIcon as Icon} from '@fortawesome/react-fontawesome';
import {faTrash, faCopy, faSave} from '@fortawesome/free-solid-svg-icons';
import {GraphContext} from '../../../context/GraphContext.react';
import {GraphName} from './GraphName.react';
import {EditButton} from './EditButton.react';
import {SaveButton} from './SaveButton';
import {MaximizeButton} from './MaximizeButton.react';
import {MARKERS, TIME_RANGE} from '../../constants';

import './graphHeader.css';

export const GraphHeader = (props) => {
    const {
        tabId,
        graph,
        timeRange,
        maximized,
        graphRef,
        onSubmitQuery,
        onMaximize,
    } = props;
    const {id, name} = graph;

    const graphState = useContext(GraphContext) || {};
    const {removeGraph, updateGraphProp, selectGraph} = graphState;

    const handleName = useCallback(
        (newName) => {
            if (newName !== name) {
                updateGraphProp(id, newName, 'name');
            }
        },
        [id, name, updateGraphProp]
    );

    const handleRemove = () => {
        if (removeGraph) {
            removeGraph(id);
        }
    };

    const handleCopy = useCallback(() => {
        const graphCopy = structuredClone(graph);
        delete graphCopy['id'];
        selectGraph(graphCopy);
    }, [graph, selectGraph]);

    return (
        <div className="graph-header">
            <div className="left-actions">
                <MaximizeButton maximized={maximized} onMaximize={onMaximize} />
            </div>
            <div className="header-content">
                <GraphName name={name} onChange={handleName} />
            </div>
            <div className="actions">
                <EditButton
                    tabId={tabId}
                    graph={graph}
                    timeRange={timeRange}
                    onSubmitQuery={onSubmitQuery}
                />
                <Button
                    className="action-button"
                    title="Copy visualization"
                    onClick={handleCopy}
                >
                    <Icon icon={faCopy} />
                </Button>
                <SaveButton graphName={name} graphRef={graphRef} />
                <Button
                    className="action-button"
                    title="Remove visualization"
                    onClick={handleRemove}
                >
                    <Icon icon={faTrash} />
                </Button>
            </div>
        </div>
    );
};
