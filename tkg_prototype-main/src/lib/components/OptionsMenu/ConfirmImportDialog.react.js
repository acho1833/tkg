import React from 'react';
import {Dialog, Button, Classes, Intent} from '@blueprintjs/core';

export const ConfirmImportDialog = (props) => {
    const {showDialog, onImport, onCancel} = props;

    const handleConfirm = () => {
        if (onImport) {
            onImport();
        }
    };

    const handleClose = () => {
        if (onCancel) {
            onCancel();
        }
    };

    return (
        <div className="confirm-import">
            <Dialog
                className={`confirm-import-dialog`}
                isOpen={showDialog}
                onClose={handleClose}
                title="Confirm Import"
                canOutsideClickClose={false}
            >
                <div className={Classes.DIALOG_BODY}>
                    <div>
                        Discard the current session and import the selected
                        session?
                    </div>
                </div>
                <div className={Classes.DIALOG_FOOTER}>
                    <div className={Classes.DIALOG_FOOTER_ACTIONS}>
                        <Button onClick={handleConfirm} intent={Intent.DANGER}>
                            Yes, import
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
