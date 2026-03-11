import React from 'react';
import {GraphsPanel} from '../../../GraphsPanel';

export const VisPreview = (props) => {
    const {preview} = props;

    return (
        <div className="vis-preview">
            <GraphsPanel graphs={[preview]} preview={true} />
        </div>
    );
};
