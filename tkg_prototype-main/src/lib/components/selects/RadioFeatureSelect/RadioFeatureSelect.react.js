import React, {useCallback} from 'react';
import {RadioGroup} from '@blueprintjs/core';
import {VisOption} from '../../VisOption/VisOption.react';
import {AggregationRadio} from './AggregationRadio.react';
import {AGG_BY, AGG_HOW, AVERAGE, COUNT, NONE, SUM} from '../../constants';
import {getColumnAndField} from '../../../utils';
import {getUpdatedConfig} from '.';

export const RadioFeatureSelect = (props) => {
    const {
        label = '',
        className = '',
        index: selectIndex,
        onRemove,
        config,
        continuousOptions,
        featureOptions,
        onConfig,
    } = props;

    const selectedHow = config[AGG_HOW];
    const selectedBy = config[AGG_BY] ? config[AGG_BY] : undefined;

    const handleConfig = useCallback(
        (newConfig) => {
            if (onConfig) {
                onConfig(newConfig);
            }
        },
        [onConfig]
    );

    const doUpdateConfig = useCallback(
        (key, value) => {
            const updatedConfig = getUpdatedConfig(
                key,
                value,
                continuousOptions,
                config
            );
            handleConfig(updatedConfig);
        },
        [config, continuousOptions, handleConfig]
    );

    const handleAggregateHow = (evt) => {
        const how = evt.target.value;
        doUpdateConfig(AGG_HOW, how);
    };

    const handleRemove = useCallback(() => {
        onRemove(selectIndex);
    }, [selectIndex, onRemove]);

    const handleAggregateBy = (value) => {
        const {id} = value;
        const {column, field} = getColumnAndField(id);
        doUpdateConfig(AGG_BY, {column, field, id, value: id});
    };

    let deleteButton = undefined;

    if (onRemove) {
        deleteButton = (
            <button className="tkg-button" onClick={handleRemove}>
                <Icon icon={faTrash} />
            </button>
        );
    }

    const AGGREGATION_OPTIONS = [COUNT, SUM, AVERAGE];

    const aggregationRadios = AGGREGATION_OPTIONS.map((option) => {
        return (
            <AggregationRadio
                key={option}
                field={option}
                selectedHow={selectedHow}
                selectedBy={selectedBy}
                continuousOptions={continuousOptions}
                featureOptions={featureOptions}
                onSelectHow={handleAggregateHow}
                onSelectBy={handleAggregateBy}
            />
        );
    });

    return (
        <div>
            <VisOption
                label={label}
                className={`aggregation-select${className ? ` ${className}` : ''}`}
            >
                <div className="aggregation-options">
                    <RadioGroup>{aggregationRadios}</RadioGroup>
                </div>
            </VisOption>
        </div>
    );
};
