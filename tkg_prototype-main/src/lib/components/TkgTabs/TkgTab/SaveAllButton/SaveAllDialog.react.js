import React from 'react';
import {Button, Classes, Intent, Dialog, ProgressBar} from '@blueprintjs/core';
import './saveAllButton.css';

export const SaveAllDialog = (props) => {
    const {show, onClose, onSave, saving, progress} = props;

    const handleExport = () => {
        if (onSave) {
            onSave();
        }
    };

    return (
        <div className="save-dialog">
            <Dialog isOpen={show} className="save-visualization-dialog">
                <div className={Classes.DIALOG_HEADER}>Save Visualizations</div>
                {saving ? (
                    <div className="save-progress">
                        <ProgressBar
                            className="save-progress-bar"
                            value={progress}
                            intent={Intent.PRIMARY}
                        />
                        <div>Saving visualizations...</div>
                    </div>
                ) : (
                    <div className={Classes.DIALOG_BODY}>
                        <div>
                            Do you want to save all the visualizations in this
                            tab?
                        </div>
                    </div>
                )}

                <div className={Classes.DIALOG_FOOTER}>
                    {!saving && (
                        <div className={Classes.DIALOG_FOOTER_ACTIONS}>
                            <Button
                                intent={Intent.PRIMARY}
                                onClick={handleExport}
                            >
                                Yes
                            </Button>
                            <Button onClick={onClose}>Cancel</Button>
                        </div>
                    )}
                </div>
            </Dialog>
        </div>
    );
};
