import React, {useCallback, useMemo} from 'react';
import {Select} from '@blueprintjs/select';
import {MenuItem} from '@blueprintjs/core';
import {faCaretDown} from '@fortawesome/free-solid-svg-icons';
import {FontAwesomeIcon as Icon} from '@fortawesome/react-fontawesome';
import {TEMPORAL_GRANULARITIES} from '../TemporalSelects';
import {TEMPORAL, GRANULARITY, UNSET, NO_BINNING} from '../../constants';
import {getButtonLabel} from '.';

export const FeatureDropdown = (props) => {
    const {
        label,
        icon,
        selectedOption,
        selectedSuboption,
        temporalSubmenus,
        options = [],
        classes = [],
        disabled,
        title = '',
        noUnset,
        onSelect,
    } = props;

    const temporalGranularities = [...TEMPORAL_GRANULARITIES];

    temporalGranularities.unshift({
        id: NO_BINNING,
        value: 'no binning',
    });

    const featureOptions = [...options];

    if (!noUnset && selectedOption && selectedOption.value !== UNSET) {
        featureOptions.unshift({value: UNSET});
    }

    const valueRenderer = (item) => (item.value ? item.value : item);

    const handleSubmenuClick = useCallback(
        (value) => {
            if (onSelect) {
                onSelect(value);
            }
        },
        [onSelect]
    );

    const handleMenuClick = useCallback(
        (item) => {
            if (!item.temporal && !item.options && onSelect) {
                onSelect(item);
            }
        },
        [onSelect]
    );

    const getMenuItemValue = (option) => {
        let renderedValue;

        if (option.description) {
            renderedValue = (
                <div className="graph-type-option">
                    {option.image && (
                        <div className={`graph-type-thumbnail`}>
                            <img src={option.image} />
                        </div>
                    )}
                    {!option.image && (
                        <div className="graph-type-thumbnail not-available">
                            Image not available
                        </div>
                    )}
                    <div className="graph-type-value">{option.value}</div>
                    <div className="graph-type-description">
                        {option.description}
                    </div>
                </div>
            );
        } else {
            renderedValue = <div>{option.value}</div>;
        }

        return renderedValue;
    };

    const itemRenderer = useCallback(
        (item, {modifiers}) => {
            if (!modifiers.matchesPredicate) {
                return null;
            }

            let submenu = undefined;

            if (item.options && item.options.length) {
                submenu = item.options.map((option) => {
                    return (
                        <MenuItem
                            key={option.id}
                            text={getMenuItemValue(option)}
                            active={
                                selectedSuboption &&
                                option.id === selectedSuboption.id
                            }
                            onClick={() => {
                                handleSubmenuClick({item, option});
                            }}
                        />
                    );
                });
            } else if (temporalSubmenus && item[TEMPORAL]) {
                submenu = temporalGranularities.map((option) => {
                    return (
                        <MenuItem
                            key={option.id}
                            text={option.value}
                            active={
                                selectedOption &&
                                option.id === selectedOption[GRANULARITY]
                            }
                            onClick={() => {
                                handleSubmenuClick({item, option});
                            }}
                        />
                    );
                });
            }

            return (
                <MenuItem
                    className="menu-item-container"
                    key={item.id ? item.id : item.value ? item.value : item}
                    active={
                        modifiers.active ||
                        (selectedOption && item.id === selectedOption.id)
                    }
                    onClick={() => {
                        handleMenuClick(item);
                    }}
                    text={item.value ? item.value : item}
                    submenuProps={{
                        className: 'feature-dropdown-submenu',
                    }}
                >
                    {submenu}
                </MenuItem>
            );
        },
        [selectedOption, temporalSubmenus, handleMenuClick, handleSubmenuClick]
    );

    const buttonLabel = useMemo(() => {
        return label || getButtonLabel(selectedOption, selectedSuboption);
    }, [selectedOption, label]);

    return (
        <Select
            className="feature-dropdown"
            items={featureOptions}
            query={(selectedOption && selectedOption.value) || ''}
            inputValueRenderer={valueRenderer}
            itemRenderer={itemRenderer}
            activeItem={selectedOption || null}
            selectedItem={selectedOption || null}
            popoverProps={{
                minimal: true,
                className: 'feature-dropdown-popover',
            }}
            popoverContentProps={{
                className: `feature-dropdown-popover${classes.length ? ` ${classes.join(' ')}` : ''}`,
            }}
            filterable={false}
        >
            <button
                className={`tkg-button${disabled ? ' disabled' : ''}`}
                disabled={disabled}
                title={title}
            >
                <div>{buttonLabel}</div>
                {icon ? <Icon icon={icon} /> : <Icon icon={faCaretDown} />}
            </button>
        </Select>
    );
};
