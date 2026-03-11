import React from 'react';

import {NodeLink} from '../../../lib/components/Visualizations/GraphVisualization/NodeLinkGraph';

import '../../assets/stories.css';

import {args, argTypes} from '.';

import {formatters} from '../../../lib/utils/formatters';

export default {
    title: 'Visualizations Library/Graph/Node-link',
    component: NodeLink,
    args,
    argTypes,
};

const props = {
    localeFormats: formatters,
    smin: 0,
};

export const DefaultExample = (args) => (
    <div className="graph-container">
        <NodeLink {...props} {...args} />
    </div>
);
