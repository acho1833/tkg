import React from 'react';
import {TimelineComponent} from './TimelineComponent.react';
import {args} from '.';

export default {
    title: 'Visualizations Library/Timeline',
    args,
    component: TimelineComponent,
};

export const DefaultTimelineExample = (args) => {
    return <TimelineComponent args={args} />;
};
