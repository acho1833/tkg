import React from 'react';

import {InteractiveStoryline} from '../../lib/components/Visualizations/Hypergraph/Hypergraph.react';
import {UpSet} from '../../lib/components/Visualizations/Hypergraph/UpSet/UpSet.react';

import {foreground, background, combined} from './data/fgbg-uds-example.json';

import {formatters} from '../../lib/utils/formatters';

import {args, argTypes} from '../visualizations/Hypergraph';

import {drop} from '.';

// remove hypergraph and node color
const {hypergraph, ...modifiedArgs} = args;
const {nodeColor, ...modifiedArgTypes} = argTypes;

const cleanData = (data) => drop(data, ['trip1', 'trip2']);

export default {
    title: 'Foreground vs Background/UpSet',
    component: UpSet,
    args: {
        ...modifiedArgs,
        size: {
            width: 800,
            height: 350,
        },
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
            <UpSet {...props} {...args} />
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
                <UpSet {...props} {...args} hypergraph={foreground} />
                <UpSet {...props} {...args} hypergraph={background} />
            </InteractiveStoryline>
        );
    },
};
