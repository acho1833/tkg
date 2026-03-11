import React from 'react';

import {
    InteractiveStoryline,
    Hypergraph,
} from '../../lib/components/Visualizations/Hypergraph/Hypergraph.react';

import {foreground, background, combined} from './data/fgbg-uds-example.json';

import {formatters} from '../../lib/utils/formatters';

import {args, argTypes} from '../visualizations/Hypergraph';

import {drop} from '.';

const cleanData = (data) => drop(data, ['trip1', 'trip2']);

// remove hypergraph and node color
const {hypergraph, ...modifiedArgs} = args;
const {nodeColor, ...modifiedArgTypes} = argTypes;

export default {
    title: 'Foreground vs Background/Storyline',
    component: Hypergraph,
    args: {
        ...modifiedArgs,
        size: {
            width: 800,
            height: 250,
        },
        linewidth: 2,
    },
    argTypes: modifiedArgTypes,
};

// properties that every story should get and should not be editable via controls
const props = {
    localeFormats: formatters,
    cmin: 0,
};

export const Combined = {
    args: {
        hypergraph: cleanData(combined), // use the combined data for the first story
        nodeColor: {
            // set the node color to blue when a person or location is in foreground, otherwise lightgray (when undefined)
            Person: '_foreground',
            Location: '_foreground',
        },
    },
    render: (args) => (
        <InteractiveStoryline>
            <Hypergraph {...props} {...args} />
        </InteractiveStoryline>
    ),
};

export const Juxtaposed = {
    args: {
        foreground: cleanData(foreground),
        background: cleanData(background), // allow the foreground and background data to also show up in the controls
    },
    render: ({foreground, background, ...args}) => {
        // pass the foreground to the first visualization and the background to the second
        return (
            <InteractiveStoryline>
                <Hypergraph {...props} {...args} hypergraph={foreground} />
                <Hypergraph {...props} {...args} hypergraph={background} />
            </InteractiveStoryline>
        );
    },
};
