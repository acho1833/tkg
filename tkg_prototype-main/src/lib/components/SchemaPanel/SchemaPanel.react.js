import React, {useState, useEffect, useContext} from 'react';
import {Button, Drawer, Position, Classes} from '@blueprintjs/core';
import {FontAwesomeIcon as Icon} from '@fortawesome/react-fontawesome';
import {faGear} from '@fortawesome/free-solid-svg-icons';
import {QueryContext} from '../../context/QueryContext.react';

import './schemaPanel.css';

const SCHEMA_QUERY = `
CALL apoc.meta.schema()
YIELD value
UNWIND keys(value) AS key
RETURN key, value[key] AS value
`;

const TYPES_QUERY = `
MATCH (p:Person)
RETURN apoc.meta.cypher.types(p)
LIMIT 1
`;

export const SchemaPanel = (props) => {
    const {onSubmit} = props;

    const [drawerOpen, setDrawerOpen] = useState(false);

    const queryState = useContext(QueryContext);
    const {
        schemaQuery,
        schemaQueryError,
        schemaTypesQuery,
        schemaTypesQueryError,
    } = queryState;

    useEffect(() => {
        if (onSubmit) {
            onSubmit({
                cql: TYPES_QUERY,
                type: 'schema',
                key: 'schemaTypesQuery',
            });
        }

        setTimeout(() => {
            if (onSubmit) {
                onSubmit({
                    cql: SCHEMA_QUERY,
                    type: 'schema',
                    key: 'schemaQuery',
                });
            }
        }, 500);
    }, []);

    const handleOpen = () => {
        setDrawerOpen(true);
    };

    const handleClose = () => {
        setDrawerOpen(false);
    };

    const renderedSchema = schemaQuery
        ? JSON.stringify(schemaQuery)
        : undefined;

    const renderedSchemaTypes = schemaTypesQuery
        ? JSON.stringify(schemaTypesQuery)
        : undefined;

    return (
        <div className="schema-panel">
            <Button onClick={handleOpen}>
                <Icon icon={faGear} />
            </Button>
            <Drawer
                className="schema-panel-drawer"
                onClose={handleClose}
                title="Schema Panel"
                isOpen={drawerOpen}
                canOutsideClickClose={true}
                position={Position.LEFT}
                size="440px"
            >
                <div className={Classes.DRAWER_BODY}>
                    <div className="schema">
                        <div className="schema-label">DB Schema</div>
                        <div>{renderedSchema}</div>
                        {schemaQueryError && schemaQueryError.message && (
                            <div className="error">
                                {schemaQueryError.message}
                            </div>
                        )}
                    </div>
                    <div className="schema">
                        <div className="schema-label">Schema Types</div>
                        <div>{renderedSchemaTypes}</div>
                        {schemaTypesQueryError &&
                            schemaTypesQueryError.message && (
                                <div className="error">
                                    {schemaTypesQueryError.message}
                                </div>
                            )}
                    </div>
                </div>
            </Drawer>
        </div>
    );
};
