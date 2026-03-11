import React, {useState, useCallback, useRef, useContext} from 'react';
import {MenuItem, Button} from '@blueprintjs/core';
import {Select} from '@blueprintjs/select';
import {FontAwesomeIcon as Icon} from '@fortawesome/react-fontawesome';
import {faGear, faDownload, faUpload} from '@fortawesome/free-solid-svg-icons';
import {GraphContext} from '../../context/GraphContext.react';
import {TabsContext} from '../../context/TabsContext.react';
import {ConfirmImportDialog} from './ConfirmImportDialog.react';
import {exportSession, importSession} from '.';

import './optionsMenu.css';

export const OptionsMenu = () => {
    const [showConfirmDialog, setShowConfirmDialog] = useState(false);
    const [importedTabs, setImportedTabs] = useState();
    const [importedGraphs, setImportedGraphs] = useState();

    const fileInputRef = useRef(null);

    const graphState = useContext(GraphContext);
    const {selectedGraphs, updateGraphs} = graphState;

    const tabsState = useContext(TabsContext);
    const {tabsList, updateTabsList} = tabsState;

    const handleExport = useCallback(() => {
        exportSession(tabsList, selectedGraphs);
    }, [selectedGraphs, tabsList]);

    const handleImportSession = useCallback(() => {
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
            fileInputRef.current.click();
        }
    }, [fileInputRef.current]);

    const doImportSession = useCallback(
        (tabs, graphs) => {
            updateTabsList(tabs || importedTabs);
            updateGraphs(graphs || importedGraphs);
            closeConfirmDialog();
        },
        [importedTabs, importedGraphs, updateTabsList, updateGraphs]
    );

    const updateDataToImport = (dataToImport, callDialog) => {
        const {tabs, graphs} = dataToImport;
        setImportedTabs(tabs);
        setImportedGraphs(graphs);

        if (callDialog) {
            setShowConfirmDialog(true);
        } else {
            doImportSession(tabs, graphs);
        }
    };

    const closeConfirmDialog = () => {
        setImportedGraphs(undefined);
        setImportedTabs(undefined);
        setShowConfirmDialog(false);
    };

    const handleImportedFile = useCallback(
        (evt) => {
            const callDialog = selectedGraphs.length || tabsList.length > 1;
            importSession(evt, callDialog, updateDataToImport);
        },
        [selectedGraphs, tabsList, updateDataToImport]
    );

    const options = [
        {
            label: 'Export Session',
            icon: faDownload,
            onSelect: handleExport,
        },
        {
            label: 'Import Session',
            icon: faUpload,
            onSelect: handleImportSession,
        },
    ];

    const itemRenderer = (item, {modifiers}) => {
        if (!modifiers.matchesPredicate) {
            return null;
        }

        return (
            <MenuItem
                className="options-menu-item-container"
                key={item.label}
                onClick={() => {
                    item.onSelect();
                }}
                text={
                    <span className="option-item">
                        <span>{item.label}</span>
                        <span>
                            <Icon icon={item.icon} />
                        </span>
                    </span>
                }
            ></MenuItem>
        );
    };

    return (
        <div className="options-menu">
            <Select
                className="options-menu-dropdown"
                items={options}
                itemRenderer={itemRenderer}
                popoverProps={{
                    minimal: true,
                    className: 'options-menu-popover',
                }}
                popoverContentProps={{
                    className: 'options-menu-popover',
                }}
                filterable={false}
            >
                <Button>
                    <Icon icon={faGear} />
                </Button>
            </Select>
            <input
                className="file-import-input"
                ref={fileInputRef}
                type="file"
                onChange={handleImportedFile}
            />
            <ConfirmImportDialog
                showDialog={showConfirmDialog}
                onImport={doImportSession}
                onCancel={closeConfirmDialog}
            />
        </div>
    );
};
