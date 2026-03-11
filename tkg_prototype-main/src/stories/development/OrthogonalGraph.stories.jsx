import React from 'react';
import {OverlaysProvider} from '@blueprintjs/core';

import {GraphVisualization} from '../../lib/components/Visualizations/GraphVisualization';

import {props} from './data/orthogonalProps';

import '../../lib/styles/colors.css';
import '../../lib/styles/variables.css';
import '../../lib/components/tkgDashPrototype.css';
import '../assets/orthogonal.css';

export default {
    title: 'development/OrthogonalGraph',
    component: GraphVisualization,
};

export const DefaultExample = () => (
    <div style={{display: 'flex', flexDirection: 'column'}}>
        <OverlaysProvider>
            <GraphVisualization {...props} />
        </OverlaysProvider>
    </div>
);
