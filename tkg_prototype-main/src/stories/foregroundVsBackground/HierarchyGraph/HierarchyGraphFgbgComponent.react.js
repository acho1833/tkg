import React from 'react';
import {HierarchyGraphComponent} from '../../visualizations/HierarchyGraph/HierarchyGraphComponent.react';
import {JuxtaposedComponents} from '../JuxtaposedComponents.react';
import {FOREGROUND, BACKGROUND, COMBINED, JUXTAPOSED} from '../constants';
import {getPreppedNodes, combineForegroundBackgroundArgs} from '..';

export const HierarchyGraphFgbgComponent = (props) => {
    const {type, args, layout} = props;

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
                    <HierarchyGraphComponent args={updatedArgs} type={type} />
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
                        classes={['horizontal']}
                        component={HierarchyGraphComponent}
                        args={combineForegroundBackgroundArgs(
                            args,
                            foregroundNodes,
                            backgroundNodes
                        )}
                        type={type}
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
