import React from 'react';
import {ParallelPlotsComponent} from '../../visualizations/ParallelPlots/ParallelPlotsComponent.react';
import {JuxtaposedComponents} from '../JuxtaposedComponents.react';
import {FOREGROUND, BACKGROUND, COMBINED, JUXTAPOSED} from '../constants';
import {getPreppedNodes, combineForegroundBackgroundArgs} from '..';

export const ParallelPlotsFgbgComponent = (props) => {
    const {type, args, layout, config} = props;

    let renderedComponent;

    switch (layout) {
        case COMBINED: {
            const combinedNodes = getPreppedNodes(args, COMBINED);

            const updatedArgs = {
                ...args,
                ...{data: {...args.combined, ...{nodes: combinedNodes}}},
            };
            renderedComponent = (
                <div className="combined">
                    <ParallelPlotsComponent
                        args={updatedArgs}
                        type={type}
                        config={config}
                    />
                </div>
            );
            break;
        }
        case JUXTAPOSED: {
            const foregroundNodes = getPreppedNodes(args, FOREGROUND);
            const backgroundNodes = getPreppedNodes(args, BACKGROUND);

            renderedComponent = (
                <div className="juxtaposed">
                    <JuxtaposedComponents
                        component={ParallelPlotsComponent}
                        args={combineForegroundBackgroundArgs(
                            args,
                            foregroundNodes,
                            backgroundNodes
                        )}
                        type={type}
                        config={config}
                    />
                </div>
            );
            break;
        }
        default: {
            console.warn('unexpected layout', layout);
        }
    }

    return (
        <div className="hierarchy-graph-fgbg-component">
            {renderedComponent}
        </div>
    );
};
