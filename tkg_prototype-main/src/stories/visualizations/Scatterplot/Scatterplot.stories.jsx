import React from 'react';
import {ScatterplotComponent} from './ScatterplotComponent.react';
import {args, argTypes} from '.';

import '../../../lib/components/Visualizations/visualizations.css';

export default {
    title: 'Visualizations Library/Scatterplot',
    args,
    argTypes,
    component: ScatterplotComponent,
};

export const ScatterplotExample = (args) => {
    return <ScatterplotComponent args={args} />;
};
