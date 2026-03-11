import React, {useState, useCallback, useContext} from 'react';
import {v4 as uuidv4} from 'uuid';
import {TabsContext} from './TabsContext.react';
import {GraphContext} from './GraphContext.react';
import {TIME_RANGE, IMPORTED_TIME_RANGE} from '../components/constants';
import {getIndexAndList} from '.';

export const TabsProvider = (props) => {
    const {children} = props;

    const graphState = useContext(GraphContext);
    const {copyTabGraphs, removeTabGraphs, updateGraphsTimeRange} = graphState;

    const [tabsList, setTabsList] = useState([
        {id: uuidv4(), [TIME_RANGE]: [null, null]},
    ]);
    const [newSessionTrigger, setNewSessionTrigger] = useState(1);

    const addNewTab = () => {
        let id = undefined;

        setTabsList((prev) => {
            const updatedTabs = [...prev];
            id = uuidv4();
            updatedTabs.push({id, [TIME_RANGE]: [null, null]});
            return updatedTabs;
        });

        return id;
    };

    const removeTab = (id) => {
        setTabsList((prev) => {
            const {index, list: updatedTabs} = getIndexAndList(id, prev);

            if (index > -1) {
                updatedTabs.splice(index, 1);
                removeTabGraphs(id);
            }

            return updatedTabs;
        });
    };

    const updateTab = (id, prop, value) => {
        setTabsList((prev) => {
            const {index, list: updatedTabs} = getIndexAndList(id, prev);

            if (index > -1) {
                updatedTabs[index][prop] = value;
            }

            return updatedTabs;
        });
    };

    const renameTab = (id, value) => {
        updateTab(id, 'title', value);
    };

    const copyTab = useCallback(
        (oldId, callback) => {
            let newId = undefined;

            setTabsList((prev) => {
                const {index, list: updatedTabs} = getIndexAndList(oldId, prev);

                if (index > -1) {
                    const tabCopy = JSON.parse(
                        JSON.stringify(updatedTabs[index])
                    );
                    newId = uuidv4();
                    tabCopy.id = newId;
                    updatedTabs.push(tabCopy);
                }

                return updatedTabs;
            });

            copyTabGraphs(newId, oldId);

            if (callback) {
                callback(newId);
            }
        },
        [tabsList, copyTabGraphs]
    );

    const updateTabsList = (tabs) => {
        const importedTabs = tabs.map((tab) => {
            return {
                ...tab,
                [IMPORTED_TIME_RANGE]: tab[TIME_RANGE],
            };
        });
        setTabsList(importedTabs);
        setNewSessionTrigger((prev) => prev * -1);
    };

    const updateTimeRange = (id, value) => {
        updateTab(id, TIME_RANGE, value);
        updateGraphsTimeRange(id, value);
    };

    return (
        <TabsContext.Provider
            value={{
                tabsList,
                addNewTab,
                removeTab,
                renameTab,
                updateTimeRange,
                copyTab,
                updateTabsList,
                newSessionTrigger,
            }}
        >
            {children}
        </TabsContext.Provider>
    );
};
