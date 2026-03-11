import {
    FOREGROUND_BACKGROUND,
    F,
    B_NOT_F,
    NEITHER,
} from '../../lib/components/ForegroundVsBackground/constants';

export const drop = ({data, columns, ...rest}, names = []) => {
    const mask = columns.map((d) => names.indexOf(d) === -1);

    const applyDrop = (ary) => ary.filter((_, i) => mask[i]);

    return {
        data: data.map(applyDrop),
        columns: applyDrop(columns),
        ...rest,
    };
};

export const getPreppedNodes = (args = {}, dataset = '') => {
    const preppedNodes = args[dataset]?.nodes.map((node) => {
        const preppedNode = {...node};

        const isForeground = !!preppedNode._foreground;
        const isBackground =
            !!preppedNode._background && !preppedNode._foreground;

        const fgbg = isForeground ? F : isBackground ? B_NOT_F : NEITHER;

        preppedNode[FOREGROUND_BACKGROUND] = fgbg;

        return preppedNode;
    });

    return preppedNodes || {};
};

export const combineForegroundBackgroundArgs = (
    args,
    foregroundNodes,
    backgroundNodes
) => {
    const combinedArgs = {
        ...args,
        ...{
            foreground: {
                ...args.foreground,
                ...{nodes: foregroundNodes},
            },
        },
        ...{
            background: {
                ...args.background,
                ...{nodes: backgroundNodes},
            },
        },
    };

    return combinedArgs;
};
