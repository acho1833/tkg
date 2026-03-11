const LUMINANCE_THRESHOLD = 0.4;

const ONYX = '#5c5e5f';
const LIGHT_ONYX = '#929ea4';
const DARK_ONYX = '#475359';

const getLuminance = (color) => {
    const [r, g, b] = color.match(/\d+/g).map(Number);

    const [rNorm, gNorm, bNorm] = [r, g, b].map((c) => {
        const cNorm = c / 255;
        return cNorm <= 0.04045
            ? cNorm / 12.92
            : Math.pow((cNorm + 0.055) / 1.055, 2.4);
    });

    return 0.2126 * rNorm + 0.7152 * gNorm + 0.0722 * bNorm;
};

const CIRCLE_TEMPLATE = `
    height: 20px;
    width: 20px;
    border-radius: 50%;
    position: absolute;
    top: 3px;
    left: 3px;
    z-index: 20;
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 10px;
`;

export const getModifiers = (colors, bin, binKey, binDates = {}) => {
    const className = `.${binKey}`;
    const color = colors(bin);
    const luminance = getLuminance(color);

    const textColor = luminance > LUMINANCE_THRESHOLD ? 'black' : 'white';

    let circleContent = ' ';

    if (binDates[binKey]) {
        const dateObj = binDates[binKey];
        circleContent = dateObj.getDate();
    }

    const modifiers = `
        .bp5-daterangepicker.bp5-datepicker .rdp-day_hovered:not(.rdp-day_selected):not(.rdp-day_range_start):not(.rdp-day_range_middle):not(.rdp-day_range_end)${className} {
            border-radius: 0;
            background: ${LIGHT_ONYX};
            border: 2px solid transparent;
        }

        .bp5-daterangepicker.bp5-datepicker .bp5-button.bp5-minimal${className} {
            color: transparent;
            border: 2px solid transparent;
        }

        .bp5-daterangepicker.bp5-datepicker .bp5-button.bp5-minimal${className}::after {
            content: '${circleContent}';
            ${CIRCLE_TEMPLATE}
            color: ${textColor};
            background: ${color};
        }

        .bp5-daterangepicker.bp5-datepicker .bp5-button.bp5-minimal.rdp-day_hovered${className} {    
            background: ${LIGHT_ONYX};
            border-radius: 0;
        }

        .bp5-daterangepicker.bp5-datepicker .bp5-button.bp5-minimal.rdp-day_range_end${className},
        .bp5-daterangepicker.bp5-datepicker .bp5-button.bp5-minimal.rdp-day_range_start${className} {
            border-radius: 0;
            background: ${ONYX};
        }

        .bp5-daterangepicker.bp5-datepicker .bp5-button.bp5-minimal.rdp-day_hovered_start${className},
        .bp5-daterangepicker.bp5-datepicker .bp5-button.bp5-minimal.rdp-day_hovered_end${className} {
            background: ${DARK_ONYX} !important;
            border-radius: 0;
        }

        .bp5-daterangepicker.bp5-datepicker .bp5-button.bp5-minimal.rdp-day_range_middle${className} {
            border-radius: 0;
            background: ${LIGHT_ONYX};
        }
    `;

    return modifiers;
};
