import {toPng} from 'html-to-image';
import {format} from 'date-fns';

export const doSave = (graphEl, fileName, onComplete) => {
    toPng(graphEl, {
        filter: (node) => {
            // example filter
            // if (
            //     node &&
            //     node.classList &&
            //     (node.classList.contains('react-flow__minimap') ||
            //         node.classList.contains('react-flow__controls'))
            // ) {
            //     return false;
            // }

            return true;
        },
        width: graphEl.scrollWidth,
        height: graphEl.scrollHeight,
    })
        .then((dataUrl) => {
            const link = document.createElement('a');
            const now = format(Date.now(), 'yyyy-MM-dd_H-mm-ss-SSS');
            link.download = fileName
                ? `${fileName}_${now}`
                : `visualization_${now}.png`;
            link.href = dataUrl;
            link.click();

            if (onComplete) {
                onComplete();
            }
        })
        .catch((error) => {
            console.error('unable to save visualization', error);
        });
};

export const generateImage = (graphEl) => {
    return toPng(graphEl, {
        filter: (node) => {
            return true;
        },
        width: graphEl.scrollWidth,
        height: graphEl.scrollHeight,
    });
};

export const downloadZip = (zipBlob, fileName) => {
    const link = document.createElement('a');
    const now = format(Date.now(), 'yyyy-MM-dd_H-mm-ss-SSS');
    link.download = fileName
        ? `${fileName}_${now}.zip`
        : `visualizations_${now}.zip`;
    link.href = URL.createObjectURL(zipBlob);
    link.click();
    URL.revokeObjectURL(link.href);
};
