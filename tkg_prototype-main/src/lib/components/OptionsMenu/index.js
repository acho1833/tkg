import {format} from 'date-fns';

export {OptionsMenu} from './OptionsMenu.react';

const UNDEFINED_MARKER = '__UNDEFINED__';

const replaceTarget = (value, target, marker) => {
    return value === target ? marker : value;
};

// converts undefined to a special marker to preserve it in JSON
const replaceUndefined = (key, value) => {
    return replaceTarget(value, undefined, UNDEFINED_MARKER);
};

// converts special marker back to undefined
const restoreUndefined = (key, value) => {
    return replaceTarget(value, UNDEFINED_MARKER, undefined);
};

export const exportSession = (tabs = [], graphs = []) => {
    const appState = {tabs, graphs};
    const strState = JSON.stringify(appState, replaceUndefined);
    const now = format(Date.now(), 'MM-dd-yyyy_hh-mm-ss');
    const blob = new Blob([strState], {type: 'text/plain'});
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.download = `tkg_session_${now}.json`;
    link.href = url;

    link.click();
};

export const importSession = (evt, callDialog, callback) => {
    if (evt.target.files && evt.target.files[0]) {
        const fileJson = evt.target.files[0];

        if (fileJson) {
            fileJson.text().then((text) => {
                try {
                    const sessionJson = JSON.parse(text, restoreUndefined);
                    const {tabs, graphs} = sessionJson;

                    if (tabs && graphs && callback) {
                        callback({tabs, graphs}, callDialog);
                    } else {
                        console.warn(
                            'graphs and tabs not found in imported session file'
                        );
                    }
                } catch (e) {
                    console.warn('unable to parse imported session file', {
                        error: e,
                        fileText: text,
                    });
                }
            });
        }
    }
};
