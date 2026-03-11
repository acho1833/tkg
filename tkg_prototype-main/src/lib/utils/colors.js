import {DEFAULT_NODE_COLOR} from '../components/constants';

const RGBA = 'rgba';

const convertRgbToRgba = (color = '', alpha) => {
    let rgba = DEFAULT_NODE_COLOR;

    if (color.indexOf('rgb(') === 0) {
        const rgb = color.slice(4, color.length - 1);
        rgba = `${RGBA}(${rgb}, ${alpha})`;
    }

    return rgba;
};

export const convertToRgba = (color = '', alpha) => {
    // if the color is a name, like lightgray, the function can't convert it and will just return that
    let rgba = color || DEFAULT_NODE_COLOR;

    if (color.indexOf(RGBA) === 0) {
        // already rgba color
        rgba = color;
    } else if (color.indexOf('rgb(') === 0) {
        // rgb color
        rgba = convertRgbToRgba(color, alpha);
    } else if (color.length === 7 && color[0] === '#') {
        // hex color
        const rgbListValues = color
            .replace(
                /^#?([a-f\d])([a-f\d])([a-f\d])$/i,
                (m, r, g, b) => '#' + r + r + g + g + b + b
            )
            .substring(1)
            .match(/.{2}/g);

        if (rgbListValues) {
            const rgbList = rgbListValues.map((x) => parseInt(x, 16));
            const joinedRgba = [...rgbList, alpha].join(', ');
            rgba = `${RGBA}(${joinedRgba})`;
        }
    }

    return rgba;
};
