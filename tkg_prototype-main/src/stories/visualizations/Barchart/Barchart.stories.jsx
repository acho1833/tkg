import React from 'react';
import {BarchartComponent} from './BarchartComponent.react';
import {args, argTypes} from '.';

export default {
    title: 'Visualizations Library/Bar Chart',
    args,
    argTypes,
    component: BarchartComponent,
};

export const DefaultBarChart = (args) => {
    return <BarchartComponent args={args} />;
};
