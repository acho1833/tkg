import React from 'react';

import {NodeLink} from '../../lib/components/Visualizations/GraphVisualization/NodeLinkGraph';

import {args, argTypes, cleanGraph} from '../visualizations/Graph';

import {formatters} from '../../lib/utils/formatters';

import {
    foreground,
    background,
    combined,
} from './data/fgbg-purchase-example.json';

const {nodeColor, ...modifiedArgTypes} = argTypes;

export default {
    title: 'Foreground vs Background/Node Link',
    component: NodeLink,
    args: {
        ...args,
        nodeColor: {
            Purchase: '_foreground',
            Person: '_label',
            Location: '_label',
        },
        dates: {
            Purchase: 'date',
        },
    },
    argTypes: modifiedArgTypes,
};

const props = {
    localeFormats: formatters,
    smin: 0,
};

export const Combined = {
    args: {
        graph: cleanGraph(combined), // use the combined data for the first story
    },
    render: (args) => <NodeLink {...props} {...args} />,
};

export const Juxtaposed = {
    args: {
        foreground: cleanGraph(foreground),
        background: cleanGraph(background), // allow the foreground and background data to also show up in the controls
    },
    render: (args) => {
        return (
            <div>
                <NodeLink {...props} {...args} graph={foreground} />
                <NodeLink {...props} {...args} graph={background} />
            </div>
        );
    },
};
