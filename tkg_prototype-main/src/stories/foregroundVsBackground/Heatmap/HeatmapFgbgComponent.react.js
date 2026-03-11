import React, {useState} from 'react';
import {Radio, RadioGroup} from '@blueprintjs/core';
import {HeatmapComponent} from '../../visualizations/Heatmap/HeatmapComponent.react';
import {
    F,
    B,
    B_NOT_F,
    F_NOT_B,
    F_AND_B,
} from '../../../lib/components/ForegroundVsBackground/constants';
import {COMBINED} from '../constants';
import {getPreppedNodes} from '..';

export const HeatmapFgbgComponent = (props) => {
    const {args} = props;

    const [scatterplot, setScatterplot] = useState(F);
    const [heatmap, setHeatmap] = useState(B);

    const combinedNodes = getPreppedNodes(args, COMBINED);

    const updatedArgs = {
        ...args,
        ...{data: {...args.combined, ...{nodes: combinedNodes}}},
    };

    const handleScatterplot = (evt) => {
        setScatterplot(evt.target.value);
    };

    const handleHeatmap = (evt) => {
        setHeatmap(evt.target.value);
    };

    return (
        <div className="combined">
            <HeatmapComponent
                args={updatedArgs}
                fgbg={{foreground: scatterplot, background: heatmap}}
            />
            <div>
                <RadioGroup className="fgbg-radios" label="Scatterplot">
                    <div>
                        <Radio
                            label={F}
                            onChange={handleScatterplot}
                            value={F}
                            checked={scatterplot === F}
                        />
                        <Radio
                            label={F_NOT_B}
                            onChange={handleScatterplot}
                            value={F_NOT_B}
                            checked={scatterplot === F_NOT_B}
                        />
                        <Radio
                            label={F_AND_B}
                            onChange={handleScatterplot}
                            value={F_AND_B}
                            checked={scatterplot === F_AND_B}
                        />
                    </div>
                </RadioGroup>

                <RadioGroup className="fgbg-radios" label="Heatmap">
                    <div>
                        <Radio
                            label={B}
                            onChange={handleHeatmap}
                            value={B}
                            checked={heatmap === B}
                        />
                        <Radio
                            label={B_NOT_F}
                            onChange={handleHeatmap}
                            value={B_NOT_F}
                            checked={heatmap === B_NOT_F}
                        />
                        <Radio
                            label={F_AND_B}
                            onChange={handleHeatmap}
                            value={F_AND_B}
                            checked={heatmap === F_AND_B}
                        />
                    </div>
                </RadioGroup>
            </div>
        </div>
    );
};
