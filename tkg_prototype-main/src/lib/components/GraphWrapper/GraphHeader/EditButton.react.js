import React, {Fragment, useState, useCallback} from 'react';
import {Button} from '@blueprintjs/core';
import {FontAwesomeIcon as Icon} from '@fortawesome/react-fontawesome';
import {faPencil} from '@fortawesome/free-solid-svg-icons';
import {VisDialog} from '../../VisDialog';

export const EditButton = (props) => {
    const {tabId, graph, timeRange, onSubmitQuery} = props;

    const [editGraph, setEditGraph] = useState();

    const handleEdit = useCallback(() => {
        setEditGraph(graph);
    }, [graph]);

    const handleClose = () => {
        setEditGraph(undefined);
    };

    return (
        <Fragment>
            <Button
                className="action-button edit-button"
                title="Edit visualization"
                onClick={handleEdit}
            >
                <Icon icon={faPencil} />
            </Button>
            <VisDialog
                currentGraph={editGraph}
                tabId={tabId}
                timeRange={timeRange}
                showDialog={!!editGraph}
                onSubmitQuery={onSubmitQuery}
                onClose={handleClose}
            />
        </Fragment>
    );
};
