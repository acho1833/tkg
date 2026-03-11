import React from 'react';
import {JsonTableCell} from './JsonTableCell.react';

import '../../../../../../../node_modules/pretty-print-json/dist/css/pretty-print-json.css';

export const JsonTable = (props) => {
    const {results} = props;

    const header = results.columns.map((column, index) => {
        const columnLabel = results.nodes[results.data[0][index]]['_label'];

        return (
            <th className="header-column" key={column}>
                {`${column}:${columnLabel}`}
            </th>
        );
    });

    const body = results.data.map((row, r) => {
        const cells = row.map((cell, c) => {
            const node = results.nodes[cell];
            return (
                <td key={`${r}-${c}`}>
                    <JsonTableCell content={node} />
                </td>
            );
        });

        return <tr key={r}>{cells}</tr>;
    });

    return (
        <table className="json-table">
            <thead>
                <tr>{header}</tr>
            </thead>
            <tbody>{body}</tbody>
        </table>
    );
};
