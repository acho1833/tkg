import React, {Fragment, useState, useCallback} from 'react';
import {Button} from '@blueprintjs/core';
import {FontAwesomeIcon as Icon} from '@fortawesome/react-fontawesome';
import {faSave} from '@fortawesome/free-solid-svg-icons';
import {doSave} from '../../../../utils/exporter';
import {SaveDialog} from './SaveDialog.react';

export const SaveButton = (props) => {
    const {graphName, graphRef} = props;

    const [showDialog, setShowDialog] = useState(false);

    const handleOpen = () => {
        setShowDialog(true);
    };

    const handleClose = () => {
        setShowDialog(false);
    };

    const handleSave = useCallback(
        (fileName) => {
            doSave(graphRef.current, fileName, handleClose);
        },
        [graphRef]
    );

    return (
        <Fragment>
            <Button
                className="action-button save-button"
                title="Save visualization"
                onClick={handleOpen}
            >
                <Icon icon={faSave} />
            </Button>
            <SaveDialog
                show={showDialog}
                graphName={graphName}
                onClose={handleClose}
                onSave={handleSave}
            />
        </Fragment>
    );
};
