export {TkgTabs} from './TkgTabs.react';

export const ancestorHasClass = (target, className) => {
    if (target && className && target !== document) {
        if (target.classList.contains(className)) {
            return true;
        } else {
            return ancestorHasClass(target.parentNode, className);
        }
    }
    return false;
};
