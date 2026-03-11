import React, {useState, useContext, useRef} from 'react';
import {FontAwesomeIcon as Icon} from '@fortawesome/react-fontawesome';
import {faPlus} from '@fortawesome/free-solid-svg-icons';
import {GraphContext} from '../../../context/GraphContext.react';
import {GraphsPanel} from '../../GraphsPanel';
import {VisDialog} from '../../VisDialog';
import {TimeRangeSelect} from '../../TimeRangeSelect';
import {TIME_RANGE, IMPORTED_TIME_RANGE} from '../../constants';
import {SaveAllButton} from './SaveAllButton';

import './tkgTab.css';

export const TkgTab = (props) => {
    const {info, timeRangeEncodings, onSubmitQuery} = props;

    const [showDialog, setShowDialog] = useState(false);

    const graphState = useContext(GraphContext);
    const {selectedGraphs} = graphState;

    const tabRef = useRef(null);

    const filteredGraphs = selectedGraphs.filter(
        (graph) => graph.tabId === info.id
    );

    const handleShowDialog = () => {
        setShowDialog(true);
    };

    const handleCloseDialog = () => {
        setShowDialog(false);
    };

    const updateShowDialog = (value) => {
        setShowDialog(value);
    };

    const disabled = !filteredGraphs.length;
    const timeRange = info[TIME_RANGE];
    const importedTimeRange = info[IMPORTED_TIME_RANGE];

    return (
        <div className="tkg-tab" ref={tabRef}>
            <div className="top-section">
                <div className="buttons">
                    <button className={`tkg-button`} onClick={handleShowDialog}>
                        <div>Add Visualization</div>
                        <Icon icon={faPlus} />
                    </button>
                    <SaveAllButton disabled={disabled} tabRef={tabRef} />
                </div>
                <TimeRangeSelect
                    tabId={info.id}
                    timeRange={timeRange}
                    importedTimeRange={importedTimeRange}
                    timeRangeEncodings={timeRangeEncodings}
                />
            </div>
            <GraphsPanel
                tabId={info.id}
                graphs={filteredGraphs}
                onSubmitQuery={onSubmitQuery}
            />
            <VisDialog
                tabId={info.id}
                timeRange={timeRange}
                showDialog={showDialog}
                onUpdateShowDialog={updateShowDialog}
                onSubmitQuery={onSubmitQuery}
                onClose={handleCloseDialog}
            />
        </div>
    );
};
