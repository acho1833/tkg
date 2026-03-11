import React from 'react';

import {
    InteractiveStoryline,
    Hypergraph,
} from '../../../lib/components/Visualizations/Hypergraph/Hypergraph.react';
import '../../../lib/components/Visualizations/Hypergraph/hypergraph.css';

import resultsLarge from '../data/large_gathering_result';
import resultsMedium from '../data/medium-hypergraph.json';
import {props as debugProps} from '../data/small_query_with_singletons';

import {formatters} from '../../../lib/utils/formatters';

import {args, argTypes, cleanHypergraph} from '.';

export default {
    title: 'Visualizations Library/Hypergraph/Storyline',
    component: Hypergraph,
    args,
    argTypes,
};

// properties that every story should get and should not be editable via controls
const props = {
    localeFormats: formatters,
    cmin: 0,
};

export const DefaultExample = (args) => (
    <InteractiveStoryline>
        <Hypergraph {...props} {...args} />
    </InteractiveStoryline>
);

export const MediumExample = {
    args: {
        hypergraph: cleanHypergraph(resultsMedium),
    },
    render: DefaultExample, // This is handy, we already have a way to render the component (the above story), so just reuse it
};

export const LargeExample = {
    args: {
        hypergraph: cleanHypergraph(resultsLarge),

        // set some default props that work better with the large visualization
        linewidth: 1,
        size: {width: 2048, height: 450},
    },
    render: DefaultExample,
};

export const SmallQueryWithSingletons = {
    args: {
        hypergraph: debugProps.hypergraph,

        // set the projection to work with the above data
        projection: debugProps.projection,
    },
    render: DefaultExample,
};
