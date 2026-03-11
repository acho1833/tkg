import React from 'react';

import {ZoomMenu} from '../../lib/components/GraphInteractions/ZoomMenu';

export default {
    title: 'development/ZoomMenu',
    component: ZoomMenu,
};

export const DefaultExample = () => (
    <div style={{display: 'flex', flexDirection: 'column'}}>
        <ZoomMenu show={true} />
    </div>
);
