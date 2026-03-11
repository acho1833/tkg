import React, {useState, useCallback, useContext, useEffect} from 'react';
import {Tab, Tabs} from '@blueprintjs/core';
import {FontAwesomeIcon as Icon} from '@fortawesome/react-fontawesome';
import {faPlus} from '@fortawesome/free-solid-svg-icons';
import {TabsContext} from '../../context/TabsContext.react';
import {TkgTab} from './TkgTab';
import {TabHeader} from './TabHeader';
import {PREVENT_TAB_CHANGE} from '../constants';
import {ancestorHasClass} from '.';

import './tkgTabs.css';

const NEW_TAB = 'new-tab';

export const TkgTabs = (props) => {
    const {timeRangeEncodings, onSubmitQuery} = props;

    const tabsState = useContext(TabsContext);
    const {
        tabsList = [],
        addNewTab,
        renameTab,
        removeTab,
        copyTab,
        newSessionTrigger,
    } = tabsState;

    const [activeTab, setActiveTab] = useState(
        tabsList && tabsList[0] && tabsList[0].id ? tabsList[0].id : undefined
    );

    useEffect(() => {
        if (tabsList && tabsList[0] && tabsList[0].id) {
            setActiveTab(tabsList[0].id);
        }
    }, [newSessionTrigger]);

    const handleRemoveTab = useCallback(
        (id) => {
            if (activeTab === id) {
                if (tabsList.length > 1) {
                    if (tabsList[0].id === activeTab) {
                        setActiveTab(tabsList[1].id);
                    } else {
                        setActiveTab(tabsList[0].id);
                    }
                } else {
                    setActiveTab(undefined);
                }
            }
            if (removeTab) {
                removeTab(id);
            }
        },
        [activeTab, tabsList]
    );

    const handleCopyTab = (id) => {
        const onCopyComplete = (newTab) => {
            if (newTab && newTab.id) {
                setActiveTab(newTab.id);
            }
        };

        if (copyTab) {
            copyTab(id, onCopyComplete);
        }
    };

    const renderedTabs = tabsList.map((tabInfo) => {
        const {id, title = 'New Tab'} = tabInfo;
        return (
            <Tab
                key={id}
                id={id}
                title={
                    <TabHeader
                        id={id}
                        title={title}
                        activeTab={activeTab}
                        onRenameTab={renameTab}
                        onRemoveTab={handleRemoveTab}
                        onCopyTab={handleCopyTab}
                    />
                }
                panel={
                    <TkgTab
                        info={tabInfo}
                        timeRangeEncodings={timeRangeEncodings}
                        onSubmitQuery={onSubmitQuery}
                    />
                }
            />
        );
    });

    renderedTabs.push(
        <Tab
            key="new-tab"
            id={NEW_TAB}
            title={
                <div className="new-tab-button">
                    <Icon icon={faPlus} />
                </div>
            }
            panel={<div></div>}
        />
    );

    const selectTab = (id, prevTab, evt) => {
        if (!ancestorHasClass(evt.target, PREVENT_TAB_CHANGE)) {
            if (id === NEW_TAB) {
                const tabId = addNewTab();
                setActiveTab(tabId);
            } else {
                setActiveTab(id);
            }
        }
    };

    return (
        <div className="tkg-tabs">
            <Tabs onChange={selectTab} selectedTabId={activeTab}>
                {renderedTabs}
            </Tabs>
        </div>
    );
};
