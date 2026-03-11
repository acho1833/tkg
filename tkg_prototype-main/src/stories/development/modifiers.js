export const CIRCLES = 'circles';
export const CIRCLE_SELECTION = 'circleSelection';
export const CIRCLE_SELECTION_OUTLINE = 'circleSelectionOutline';
export const COLOR_CIRCLES = 'colorCircles';
export const COLOR_CIRCLES_GREY_SELECTION = 'colorCirclesGreySelection';
export const NUMBERS = 'numbers';
export const SIZING = 'sizing';
export const COLOR_NUMBERS = 'colorNumbers';
export const GRAY_BACKGROUND = 'grayBackground';
export const ONYX = '#5c5e5f';
export const LIGHT_ONYX = '#929ea4';
export const DARK_ONYX = '#475359';

const LUMINANCE_THRESHOLD = 0.4;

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

export const getModifiers = (
    colors,
    bin,
    binDate,
    binDates = {},
    modifierType = ''
) => {
    const className = `.${binDate}`;
    const color = colors(bin);
    const luminance = getLuminance(color);

    const textColor = luminance > LUMINANCE_THRESHOLD ? 'black' : 'white';
    const oppositeTextColor =
        luminance > LUMINANCE_THRESHOLD ? 'white' : 'black';

    const borderColor = 'dodgerblue';
    const borderThickness = '2px';
    const grayBackground = '#b0b0b0';
    /*
        .rdp-day_hovered -- hovered state not actually when mouse is over button, but shows the button would be included in the selected range if the mouse is clicked on a different button to lock in the range.

        .rdp-day_hovered_start -- the hovered state of the button the mouse is over when clicking that button sets it as the start of the selected range.

        .rdp-day_range_start -- start of selected range 

        .rdp-day_range_end -- end of selected range

        .rdp-day_range_middle -- inner part of the selected range

    */

    let modifiers = '';

    switch (modifierType) {
        case CIRCLES: {
            modifiers = `
                .bp5-daterangepicker.bp5-datepicker .rdp-day_hovered:not(.rdp-day_selected):not(.rdp-day_range_start):not(.rdp-day_range_middle):not(.rdp-day_range_end)${className} {
                    border-radius: 0;
                    background-color: ${color};
                    border: 2px solid transparent;
                }

                .bp5-daterangepicker.bp5-datepicker .bp5-button.bp5-minimal${className} {
                    background-color: ${color};
                    color: ${textColor};
                    border: 2px solid transparent;
                    border-radius: 50%;
                }

                .bp5-daterangepicker.bp5-datepicker .bp5-button.bp5-minimal.rdp-day_hovered${className} {    
                    opacity: .5;
                    border-radius: 0;
                }

                .bp5-daterangepicker.bp5-datepicker .bp5-button.bp5-minimal.rdp-day_range_end${className},
                .bp5-daterangepicker.bp5-datepicker .bp5-button.bp5-minimal.rdp-day_range_start${className} {
                    border: 2px solid ${borderColor};
                    border-radius: 0;
                }

                .bp5-daterangepicker.bp5-datepicker .bp5-button.bp5-minimal.rdp-day_hovered_start${className},
                .bp5-daterangepicker.bp5-datepicker .bp5-button.bp5-minimal.rdp-day_hovered_end${className} {
                    border: 2px solid black;
                    border-radius: 0;
                }

                .bp5-daterangepicker.bp5-datepicker .bp5-button.bp5-minimal.rdp-day_range_middle${className} {
                    border-radius: 0;
                }
            `;
            break;
        }
        case CIRCLE_SELECTION: {
            let circleContent = ' ';

            if (binDates[binDate]) {
                const dateObj = binDates[binDate];
                circleContent = dateObj.getDate();
            }

            modifiers = `
                .bp5-daterangepicker.bp5-datepicker .rdp-day_hovered:not(.rdp-day_selected):not(.rdp-day_range_start):not(.rdp-day_range_middle):not(.rdp-day_range_end)${className} {
                    border-radius: 0;
                    color: ${textColor};
                    background: ${color};
                }

                .bp5-daterangepicker.bp5-datepicker .bp5-button.bp5-minimal${className} {
                    color: ${textColor};
                    background: ${color};
                }

                .bp5-daterangepicker.bp5-datepicker .bp5-button.bp5-minimal.rdp-day_hovered${className}::after {
                    content: '${circleContent}';
                    ${CIRCLE_TEMPLATE}
                    color: white;
                    background: ${LIGHT_ONYX};
                }

                .bp5-daterangepicker.bp5-datepicker .bp5-button.bp5-minimal.rdp-day_range_end${className}::after,
                .bp5-daterangepicker.bp5-datepicker .bp5-button.bp5-minimal.rdp-day_range_start${className}::after {
                    content: '${circleContent}';
                    ${CIRCLE_TEMPLATE}
                    color: black;
                    background: ${DARK_ONYX};
                }

                .bp5-daterangepicker.bp5-datepicker .bp5-button.bp5-minimal.rdp-day_hovered_start${className}::after,
                .bp5-daterangepicker.bp5-datepicker .bp5-button.bp5-minimal.rdp-day_hovered_end${className}::after {
                    content: '${circleContent}';
                    ${CIRCLE_TEMPLATE}
                    color: white;
                    background: ${ONYX};
                } 

                .bp5-daterangepicker.bp5-datepicker .bp5-button.bp5-minimal.rdp-day_range_middle${className}::after {
                    content: '${circleContent}';
                    ${CIRCLE_TEMPLATE}
                    color: black;
                    background: ${LIGHT_ONYX};
                }
            `;
            break;
        }
        case CIRCLE_SELECTION_OUTLINE: {
            let circleContent = ' ';

            if (binDates[binDate]) {
                const dateObj = binDates[binDate];
                circleContent = dateObj.getDate();
            }

            modifiers = `
                .bp5-daterangepicker.bp5-datepicker .rdp-day_hovered:not(.rdp-day_selected):not(.rdp-day_range_start):not(.rdp-day_range_middle):not(.rdp-day_range_end)${className} {
                    border-radius: 0;
                    color: ${textColor};
                    background: ${color};
                }

                .bp5-daterangepicker.bp5-datepicker .bp5-button.bp5-minimal${className} {
                    color: ${textColor};
                    background: ${color};
                }

                .bp5-daterangepicker.bp5-datepicker .bp5-button.bp5-minimal.rdp-day_hovered${className}::after {
                    content: '${circleContent}';
                    ${CIRCLE_TEMPLATE}
                    color: ${textColor} !important;
                    background: ${color} !important;
                    border: ${borderThickness} solid ${textColor} !important;
                }

                .bp5-daterangepicker.bp5-datepicker .bp5-button.bp5-minimal.rdp-day_range_end${className}::after,
                .bp5-daterangepicker.bp5-datepicker .bp5-button.bp5-minimal.rdp-day_range_start${className}::after {
                    content: '${circleContent}';
                    ${CIRCLE_TEMPLATE}
                    color: ${oppositeTextColor};
                    background: ${textColor};
                }

                .bp5-daterangepicker.bp5-datepicker .bp5-button.bp5-minimal.rdp-day_hovered_start${className}::after,
                .bp5-daterangepicker.bp5-datepicker .bp5-button.bp5-minimal.rdp-day_hovered_end${className}::after {
                    content: '${circleContent}';
                    ${CIRCLE_TEMPLATE}
                    color: ${textColor} !important;
                    background: ${color} !important;
                    border: ${borderThickness} solid ${textColor} !important;
                } 

                .bp5-daterangepicker.bp5-datepicker .bp5-button.bp5-minimal.rdp-day_range_middle${className}::after {
                    content: '${circleContent}';
                    ${CIRCLE_TEMPLATE}
                    color: ${oppositeTextColor};
                    background: ${textColor};
                }
            `;
            break;
        }
        case COLOR_CIRCLES: {
            let circleContent = ' ';

            if (binDates[binDate]) {
                const dateObj = binDates[binDate];
                circleContent = dateObj.getDate();
            }

            modifiers = `
                .bp5-daterangepicker.bp5-datepicker .rdp-day_hovered:not(.rdp-day_selected):not(.rdp-day_range_start):not(.rdp-day_range_middle):not(.rdp-day_range_end)${className} {
                    border-radius: 0;
                    background: #99C7BC;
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
                    background: #99C7BC;
                    border-radius: 0;
                }

                .bp5-daterangepicker.bp5-datepicker .bp5-button.bp5-minimal.rdp-day_range_end${className},
                .bp5-daterangepicker.bp5-datepicker .bp5-button.bp5-minimal.rdp-day_range_start${className} {
                    border-radius: 0;
                    background: #5BB9A2;
                }

                .bp5-daterangepicker.bp5-datepicker .bp5-button.bp5-minimal.rdp-day_hovered_start${className},
                .bp5-daterangepicker.bp5-datepicker .bp5-button.bp5-minimal.rdp-day_hovered_end${className} {
                    background: #75A398 !important;
                    border-radius: 0;
                }

                .bp5-daterangepicker.bp5-datepicker .bp5-button.bp5-minimal.rdp-day_range_middle${className} {
                    border-radius: 0;
                    background: #99C7BC;
                }
            `;
            break;
        }
        case COLOR_CIRCLES_GREY_SELECTION: {
            let circleContent = ' ';

            if (binDates[binDate]) {
                const dateObj = binDates[binDate];
                circleContent = dateObj.getDate();
            }

            modifiers = `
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
            break;
        }
        case COLOR_NUMBERS: {
            modifiers = `
                .bp5-daterangepicker.bp5-datepicker .bp5-button.bp5-minimal${className} {
                    font-weight: bold;
                    color: ${color};
                }
            `;
            break;
        }
        case NUMBERS: {
            modifiers = `
                .bp5-daterangepicker.bp5-datepicker .bp5-button.bp5-minimal${className} {
                    font-weight: bold;
                }
            `;
            break;
        }
        case SIZING: {
            modifiers = `
                .bp5-daterangepicker.bp5-datepicker .bp5-button.bp5-minimal${className} {
                    background-color: ${color};
                    color: ${textColor};
                    border: 2px solid transparent;
                }
                
                .bp5-daterangepicker.bp5-datepicker .bp5-button.bp5-minimal:not(.rdp-day_selected):not(.rdp-day_range_start):not(.rdp-day_range_middle):not(.rdp-day_range_end)${className} {
                    width: 20px;
                    height: 24px;
                    min-height: unset;
                    min-width: unset;
                }
            `;
            break;
        }
        case GRAY_BACKGROUND: {
            modifiers = `
                .bp5-daterangepicker.bp5-datepicker .rdp-day_hovered:not(.rdp-day_selected):not(.rdp-day_range_start):not(.rdp-day_range_middle):not(.rdp-day_range_end)${className} {
                    border-radius: 0;
                    background: #99C7BC;
                    border: 2px solid transparent;
                }

                .bp5-daterangepicker.bp5-datepicker .bp5-button.bp5-minimal${className} {
                    background-color: ${grayBackground};
                    color: ${color};
                    border: 2px solid transparent;
                }

                .bp5-daterangepicker.bp5-datepicker .bp5-button.bp5-minimal.rdp-day_hovered${className} {    
                    background: #99C7BC;
                    border-radius: 0;
                }

                .bp5-daterangepicker.bp5-datepicker .bp5-button.bp5-minimal.rdp-day_range_end${className},
                .bp5-daterangepicker.bp5-datepicker .bp5-button.bp5-minimal.rdp-day_range_start${className} {
                    border-radius: 0;
                    background: #5BB9A2;
                }

                .bp5-daterangepicker.bp5-datepicker .bp5-button.bp5-minimal.rdp-day_hovered_start${className},
                .bp5-daterangepicker.bp5-datepicker .bp5-button.bp5-minimal.rdp-day_hovered_end${className} {
                    background: #75A398 !important;
                    border-radius: 0;
                }

                .bp5-daterangepicker.bp5-datepicker .bp5-button.bp5-minimal.rdp-day_range_middle${className} {
                    border-radius: 0;
                    background: #99C7BC;
                }
            `;
            break;
        }
    }

    return modifiers;
};
