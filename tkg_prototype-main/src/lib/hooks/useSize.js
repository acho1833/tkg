import {useMemo, useContext} from 'react';
import {GraphContext} from '../context/GraphContext.react';

export const useSize = (defaultSize, previewSize, preview, maximized) => {
    const graphState = useContext(GraphContext);

    const appDimensions = graphState ? graphState.appDimensions : {};

    const result = useMemo(() => {
        let size = defaultSize;

        if (preview) {
            size = previewSize;
        } else if (maximized) {
            const {height, width} = appDimensions;

            if (isFinite(height) && isFinite(width)) {
                size = {height: height - 200, width: width - 100};
            }
        }

        return size;
    }, [defaultSize, previewSize, preview, maximized, appDimensions]);

    return result;
};
