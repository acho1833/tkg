import React, {useState, useCallback} from 'react';
import {Dialog, Button, Classes, Intent} from '@blueprintjs/core';
import {FontAwesomeIcon as Icon} from '@fortawesome/react-fontawesome';
import {faTrash} from '@fortawesome/free-solid-svg-icons';
import {PREVENT_TAB_CHANGE} from '../../constants';

export const DeleteTabButton = (props) => {
    const {title, onRemoveTab} = props;

    const [showDialog, setShowDialog] = useState(false);

    const handleClose = () => {
        setShowDialog(false);
    };

    const handleShowDialog = () => {
        setShowDialog(true);
    };

    const handleConfirm = useCallback(() => {
        if (onRemoveTab) {
            onRemoveTab();
        }
    }, [onRemoveTab]);

    return (
        <div className="delete-tab-button">
            <Button
                className="action-button"
                title="Remove tab"
                onClick={handleShowDialog}
            >
                <Icon icon={faTrash} />
            </Button>
            <Dialog
                className={`confirm-delete-dialog ${PREVENT_TAB_CHANGE}`}
                isOpen={showDialog}
                onClose={handleClose}
                title="Confirm Remove"
                canOutsideClickClose={false}
            >
                <div className={`${Classes.DIALOG_BODY} ${PREVENT_TAB_CHANGE}`}>
                    <div>
                        Remove this tab, <strong>{title || 'New Tab'}</strong>,
                        and the visualizations that have been added to it?
                    </div>
                </div>
                <div className={Classes.DIALOG_FOOTER}>
                    <div
                        className={`${Classes.DIALOG_FOOTER_ACTIONS} ${PREVENT_TAB_CHANGE}`}
                    >
                        <Button onClick={handleConfirm} intent={Intent.DANGER}>
                            Yes, remove
                        </Button>
                        <Button autoFocus={true} onClick={handleClose}>
                            Cancel
                        </Button>
                    </div>
                </div>
            </Dialog>
        </div>
    );
};
