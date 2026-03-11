import React, {useRef, useEffect} from 'react';
import {prettyPrintJson} from 'pretty-print-json';

const prettifyJson = (data) => {
    let prettyJson = <div className="not-able-to-generate"></div>;

    if (typeof data === 'object') {
        try {
            prettyJson = prettyPrintJson.toHtml(data, {
                indent: 2,
                quoteKeys: true,
                trailingCommas: false,
            });
        } catch (e) {
            console.warn(e);
        }
    } else {
        console.warn(`unable to prettify data: ${data}`);
    }

    return prettyJson;
};

export const JsonTableCell = (props) => {
    const {content = {}} = props;

    const cellRef = useRef();

    useEffect(() => {
        if (cellRef && cellRef.current) {
            cellRef.current.innerHTML = prettifyJson(content);
        }
    }, [cellRef, content]);

    return <pre className="json-table-cell" ref={cellRef}></pre>;
};
