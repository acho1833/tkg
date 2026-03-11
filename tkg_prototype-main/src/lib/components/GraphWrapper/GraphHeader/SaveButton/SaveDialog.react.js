import React, {useCallback} from 'react';
import {Button, Classes, Intent, Dialog} from '@blueprintjs/core';

export const SaveDialog = (props) => {
    const {show, graphName, onClose, onSave} = props;

    const handleExport = useCallback(() => {
        if (onSave) {
            onSave(graphName);
        }
    }, [graphName]);

    return (
        <div className="save-dialog">
            <Dialog isOpen={show} className="save-visualization-dialog">
                <div className={Classes.DIALOG_HEADER}>Save Visualization</div>
                <div className={Classes.DIALOG_BODY}>
                    <div>
                        Do you want to save the
                        {graphName ? ` ${graphName}` : ''} visualization?
                    </div>
                </div>
                <div className={Classes.DIALOG_FOOTER}>
                    <div className={Classes.DIALOG_FOOTER_ACTIONS}>
                        <Button intent={Intent.PRIMARY} onClick={handleExport}>
                            Yes
                        </Button>
                        <Button onClick={onClose}>Cancel</Button>
                    </div>
                </div>
            </Dialog>
        </div>
    );
};
