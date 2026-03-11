import React from 'react';

import {Orthogonal} from '../../../lib/components/Visualizations/GraphVisualization/OrthogonalGraph';

import '../../assets/stories.css';

import {args, argTypes} from '.';

import {formatters} from '../../../lib/utils/formatters';

export default {
    title: 'Visualizations Library/Graph/Orthogonal',
    component: Orthogonal,
    args: {
        ...args,
        linewidth: 15,
        padding: 5,
    },
    argTypes,
};

const props = {
    localeFormats: formatters,
    smin: 0,
};

export const DefaultExample = (args) => (
    <div className="graph-container">
        <Orthogonal {...props} {...args} />
    </div>
);
