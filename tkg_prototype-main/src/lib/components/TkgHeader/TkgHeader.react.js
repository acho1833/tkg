import React from 'react';
import {Version} from './Version.react';

import './tkgHeader.css';

export const TkgHeader = (props) => {
    const {versionInfo, children} = props;
    return (
        <div className="tkg-header">
            <div className="header-left">
                {children}
                <div className="header-title">TKG Tuner</div>
            </div>
            <Version info={versionInfo} />
        </div>
    );
};
