import React from 'react';
import {Table2 as Table, Column, Cell} from '@blueprintjs/table';

import './resultsTable.css';

export const ResultsTable = (props) => {
    const {nodes = [], selectedFeatures = {}} = props;

    const tableColumns = Object.keys(selectedFeatures).flatMap((key) =>
        selectedFeatures[key]
            .filter((prop) => prop.checked)
            .map((prop) => ({column: key, cell: prop._label}))
    );

    const nodeGroups = {}; // all the Persons, Locations, Trips, etc.

    Object.keys(selectedFeatures).forEach((key) => {
        const filteredNodes = nodes.filter((node) => node._label === key);
        nodeGroups[key] = filteredNodes;
    });

    const nodesLength = nodes.length;

    const rows = new Array(nodesLength);

    let tableRows = [];

    Object.keys(nodeGroups).forEach((key) => {
        tableRows = tableColumns.map((tableColumn) => {
            return nodeGroups[key].map((node) => {
                return node[tableColumn.cell];
            });
        });
    });

    tableRows = tableRows.filter(
        (row) => row.length && row.filter((r) => !!r).length
    );

    const renderCell = (rowIndex, columnIndex) => {
        let renderedCell = <Cell></Cell>;
        if (tableRows[columnIndex] && tableRows[columnIndex][rowIndex]) {
            renderedCell = <Cell>{tableRows[columnIndex][rowIndex]}</Cell>;
        }
        return renderedCell;
    };

    const renderedColumns = tableColumns.map((tableColumn) => {
        const {column, cell} = tableColumn;
        return (
            <Column
                name={`${column}.${cell}`}
                cellRenderer={renderCell}
            ></Column>
        );
    });

    return (
        <div className="results-table">
            <div className="query-section-title">Data</div>
            <div className="data-table">
                {!nodes.length && (
                    <div className="query-section-placeholder">
                        Query must be run to preview data
                    </div>
                )}
                {!!nodes.length && (
                    <Table numRows={tableRows.length}>{renderedColumns}</Table>
                )}
            </div>
        </div>
    );
};
