import React, {useMemo} from 'react';

export const Version = (props) => {
    const {info} = props;

    const versionInfo = useMemo(() => {
        const contentParts = info ? info.split(',') : ['', ''];
        return contentParts.length > 1 ? contentParts[1] : contentParts[0];
    }, [info]);

    return <div className="version">{versionInfo}</div>;
};
