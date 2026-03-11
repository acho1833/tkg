import React from 'react';
import {Popover, Menu, MenuItem, Checkbox} from '@blueprintjs/core';
import {faCaretDown} from '@fortawesome/free-solid-svg-icons';
import {FontAwesomeIcon as Icon} from '@fortawesome/react-fontawesome';

export const FeatureSelect = (props) => {
    const {nodeType, nodeProps, onToggle} = props;

    const handleToggle = (label, checked) => {
        if (onToggle) {
            onToggle(nodeType, label, checked);
        }
    };

    const menuItems = nodeProps.map((nodeProp) => {
        const {label, checked} = nodeProp;

        return (
            <MenuItem
                shouldDismissPopover={false}
                text={
                    <Checkbox
                        label={label}
                        checked={checked}
                        onChange={() => {
                            handleToggle(label, !checked);
                        }}
                    />
                }
            ></MenuItem>
        );
    });

    const renderedMenu = <Menu>{menuItems}</Menu>;

    return (
        <div className="feature-select">
            <Popover content={renderedMenu} placement="bottom" minimal={true}>
                <button className="tkg-button">
                    <div>{nodeType}</div>
                    <Icon icon={faCaretDown} />
                </button>
            </Popover>
        </div>
    );
};
