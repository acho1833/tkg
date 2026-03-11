import React, {useCallback, useState, useEffect} from 'react';
import {Radio, RadioGroup} from '@blueprintjs/core';
import {ParallelPlotsComponent} from '../../visualizations/ParallelPlots/ParallelPlotsComponent.react';
import {ParallelPlotsFgbgComponent} from './ParallelPlotsFgbgComponent.react';
import {PARCOORDS} from '../../../lib/components/constants';
import {
    B_NOT_F,
    F,
    FOREGROUND_BACKGROUND,
} from '../../../lib/components/ForegroundVsBackground/constants';
import {COMBINED, JUXTAPOSED} from '../constants';
import {
    argsParallelCoords,
    argsParallelCoordsOptions,
    argTypes,
    combinedCoordsArgs,
    configParallelCoords,
} from '.';

import '../../assets/stories.css';

const BLACK_COLOR = '#000000';
const WHITE_COLOR = '#FFFFFF';
const GRAY_COLOR = '#CCCCCC';
const WHITE = 'white';
const BLACK = 'black';
const GRAY = 'gray';
const NORMAL = 'normal';

const getBackgroundColor = (selection) => {
    return selection === WHITE
        ? WHITE_COLOR
        : selection === BLACK
        ? BLACK_COLOR
        : undefined;
};

export default {
    title: 'Foreground vs Background/Parallel Coordinates',
    component: ParallelPlotsComponent,
    args: {
        size: {
            width: 800,
            height: 400,
        },
    },
    argTypes,
};

export const ParallelCoordinatesCombined = {
    args: {...argsParallelCoords},
    render: (args) => {
        return (
            <ParallelPlotsFgbgComponent
                args={args}
                layout={COMBINED}
                config={configParallelCoords}
                type={PARCOORDS}
            />
        );
    },
};

export const ParallelCoordinatesJuxtaposed = {
    args: argsParallelCoords,
    render: (args) => {
        return (
            <ParallelPlotsFgbgComponent
                args={args}
                layout={JUXTAPOSED}
                config={configParallelCoords}
                type={PARCOORDS}
            />
        );
    },
};

export const ParallelCoordinatesCombinedHoverToggle = {
    args: {
        ...argsParallelCoordsOptions,
        ...{hoverColor: BLACK},
    },
    argTypes: {
        hoverColor: {
            options: [BLACK, WHITE, GRAY],
            control: {type: 'select'},
        },
    },
    render: (args) => {
        const {hoverColor} = args;

        const [foregroundColor, setForegroundColor] = useState(undefined);
        const [backgroundColor, setBackgroundColor] = useState(undefined);
        const [emphasisColor, setEmphasisColor] = useState(
            hoverColor === BLACK
                ? BLACK_COLOR
                : hoverColor === WHITE
                ? WHITE_COLOR
                : hoverColor === GRAY
                ? GRAY_COLOR
                : undefined
        );

        useEffect(() => {
            setEmphasisColor(
                hoverColor === BLACK
                    ? BLACK_COLOR
                    : hoverColor === WHITE
                    ? WHITE_COLOR
                    : hoverColor === GRAY
                    ? GRAY_COLOR
                    : undefined
            );
        }, [hoverColor]);

        const [preventHoverBackground, setPreventHoverBackground] =
            useState(false);
        const [preventHoverForeground, setPreventHoverForeground] =
            useState(false);

        const handleHoverForeground = useCallback(
            (color) => {
                if (!color) {
                    if (!preventHoverForeground) {
                        setForegroundColor(color);
                    }
                } else {
                    if (preventHoverBackground) {
                        setPreventHoverBackground(false);

                        if (backgroundColor) {
                            setBackgroundColor(undefined);
                        }
                    }

                    if (preventHoverForeground) {
                        setPreventHoverForeground(false);
                    }

                    setForegroundColor(color);
                }
            },
            [preventHoverBackground, preventHoverForeground]
        );

        const handleHoverBackground = useCallback(
            (color) => {
                if (!color) {
                    if (!preventHoverBackground) {
                        setBackgroundColor(color);
                    }
                } else {
                    if (preventHoverForeground) {
                        setPreventHoverForeground(false);

                        if (foregroundColor) {
                            setForegroundColor(undefined);
                        }
                    }

                    if (preventHoverBackground) {
                        setPreventHoverBackground(false);
                    }

                    setBackgroundColor(color);
                }
            },
            [preventHoverBackground, preventHoverForeground]
        );

        const handleSetForeground = (color) => {
            setForegroundColor(color);
            setPreventHoverForeground(true);
        };

        const handleSetBackground = (color) => {
            setBackgroundColor(color);
            setPreventHoverBackground(true);
        };

        const updatedArgs = {
            ...args,
            ...{
                combinedCoordsArgs,
                ...{
                    foreground: {
                        field: FOREGROUND_BACKGROUND,
                        value: F,
                        ...{color: foregroundColor},
                    },
                    background: {
                        ...combinedCoordsArgs.background,
                        ...{color: backgroundColor},
                    },
                },
            },
        };

        return (
            <div>
                <ParallelPlotsFgbgComponent
                    args={updatedArgs}
                    layout={COMBINED}
                    config={configParallelCoords}
                    type={PARCOORDS}
                />
                <div className="toggle-options">
                    <button
                        onMouseEnter={useCallback(() => {
                            handleHoverForeground(emphasisColor);
                        }, [handleHoverForeground, emphasisColor])}
                        onMouseLeave={useCallback(() => {
                            handleHoverForeground(undefined);
                        }, [handleHoverForeground])}
                        onClick={useCallback(() => {
                            handleSetForeground(emphasisColor);
                        }, [emphasisColor])}
                        className={`toggle-button ${
                            foregroundColor === emphasisColor
                                ? emphasisColor === BLACK_COLOR
                                    ? BLACK
                                    : emphasisColor === WHITE_COLOR
                                    ? WHITE
                                    : undefined
                                : undefined
                        }`}
                    >
                        {F}
                    </button>
                    <button
                        onMouseEnter={useCallback(() => {
                            handleHoverBackground(emphasisColor);
                        }, [handleHoverBackground, emphasisColor])}
                        onMouseLeave={useCallback(() => {
                            handleHoverBackground(undefined);
                        }, [handleHoverBackground])}
                        onClick={() => {
                            handleSetBackground(BLACK_COLOR);
                        }}
                        className={`toggle-button ${
                            backgroundColor === emphasisColor
                                ? emphasisColor === BLACK_COLOR
                                    ? BLACK
                                    : emphasisColor === WHITE_COLOR
                                    ? WHITE
                                    : undefined
                                : undefined
                        }`}
                    >
                        {B_NOT_F}
                    </button>
                </div>
            </div>
        );
    },
};

export const ParallelCoordinatesCombinedHoverToggleInverse = {
    args: {
        ...argsParallelCoordsOptions,
        ...{hoverColor: BLACK},
    },
    argTypes: {
        hoverColor: {
            options: [BLACK, WHITE, GRAY],
            control: {type: 'select'},
        },
    },
    render: (args) => {
        const {hoverColor} = args;

        const [foregroundColor, setForegroundColor] = useState(undefined);
        const [backgroundColor, setBackgroundColor] = useState(undefined);
        const [emphasisColor, setEmphasisColor] = useState(
            hoverColor === BLACK
                ? BLACK_COLOR
                : hoverColor === WHITE
                ? WHITE_COLOR
                : hoverColor === GRAY
                ? GRAY_COLOR
                : undefined
        );

        useEffect(() => {
            setEmphasisColor(
                hoverColor === BLACK
                    ? BLACK_COLOR
                    : hoverColor === WHITE
                    ? WHITE_COLOR
                    : hoverColor === GRAY
                    ? GRAY_COLOR
                    : undefined
            );
        }, [hoverColor]);

        const [preventHoverBackground, setPreventHoverBackground] =
            useState(false);
        const [preventHoverForeground, setPreventHoverForeground] =
            useState(false);

        const handleHoverForeground = useCallback(
            (color) => {
                if (!color) {
                    if (!preventHoverForeground) {
                        setBackgroundColor(color);
                    }
                } else {
                    if (preventHoverBackground) {
                        setPreventHoverBackground(false);
                    }

                    if (preventHoverForeground) {
                        setPreventHoverForeground(false);

                        if (foregroundColor) {
                            setForegroundColor(undefined);
                        }
                    }

                    setBackgroundColor(color);
                }
            },
            [preventHoverBackground, preventHoverForeground]
        );

        const handleHoverBackground = useCallback(
            (color) => {
                if (!color) {
                    if (!preventHoverBackground) {
                        setForegroundColor(color);
                    }
                } else {
                    if (preventHoverForeground) {
                        setPreventHoverForeground(false);
                    }

                    if (preventHoverBackground) {
                        setPreventHoverBackground(false);

                        if (backgroundColor) {
                            setBackgroundColor(undefined);
                        }
                    }

                    setForegroundColor(color);
                }
            },
            [preventHoverBackground, preventHoverForeground]
        );

        const handleClickForeground = (color) => {
            setBackgroundColor(color);
            setPreventHoverForeground(true);
        };

        const handleClickBackground = (color) => {
            setForegroundColor(color);
            setPreventHoverBackground(true);
        };

        const updatedArgs = {
            ...args,
            ...{
                combinedCoordsArgs,
                ...{
                    foreground: {
                        field: FOREGROUND_BACKGROUND,
                        value: F,
                        ...{color: foregroundColor},
                    },
                    background: {
                        ...combinedCoordsArgs.background,
                        ...{color: backgroundColor},
                    },
                },
            },
        };

        return (
            <div>
                <ParallelPlotsFgbgComponent
                    args={updatedArgs}
                    layout={COMBINED}
                    config={configParallelCoords}
                    type={PARCOORDS}
                />
                <div className="toggle-options">
                    <button
                        onMouseEnter={useCallback(() => {
                            handleHoverForeground(emphasisColor);
                        }, [handleHoverForeground, emphasisColor])}
                        onMouseLeave={useCallback(() => {
                            handleHoverForeground(undefined);
                        }, [handleHoverForeground])}
                        onClick={useCallback(() => {
                            handleClickForeground(emphasisColor);
                        }, [emphasisColor])}
                        className={`toggle-button ${
                            foregroundColor === emphasisColor
                                ? emphasisColor === BLACK_COLOR
                                    ? BLACK
                                    : emphasisColor === WHITE_COLOR
                                    ? WHITE
                                    : emphasisColor === GRAY_COLOR
                                    ? GRAY
                                    : undefined
                                : undefined
                        }${backgroundColor ? ` active` : ''}`}
                    >
                        {F}
                    </button>
                    <button
                        onMouseEnter={useCallback(() => {
                            handleHoverBackground(emphasisColor);
                        }, [handleHoverBackground, emphasisColor])}
                        onMouseLeave={useCallback(() => {
                            handleHoverBackground(undefined);
                        }, [handleHoverBackground])}
                        onClick={() => {
                            handleClickBackground(BLACK_COLOR);
                        }}
                        className={`toggle-button ${
                            backgroundColor === emphasisColor
                                ? emphasisColor === BLACK_COLOR
                                    ? BLACK
                                    : emphasisColor === WHITE_COLOR
                                    ? WHITE
                                    : emphasisColor === GRAY_COLOR
                                    ? GRAY
                                    : undefined
                                : undefined
                        }${foregroundColor ? ` active` : ''}`}
                    >
                        {B_NOT_F}
                    </button>
                </div>
            </div>
        );
    },
};

export const ParallelCoordinatesCombinedOptions = {
    args: {
        ...argsParallelCoordsOptions,
    },
    render: (args) => {
        const [backgroundColor, setBackgroundColor] = useState(undefined);
        const [foregroundColor, setForegroundColor] = useState(undefined);
        const [emphasis, setEmphasis] = useState(undefined);

        const handleForeground = (evt) => {
            setForegroundColor(getBackgroundColor(evt.target.value));
            setEmphasis(undefined);
        };

        const handleBackground = (evt) => {
            setBackgroundColor(getBackgroundColor(evt.target.value));
            setEmphasis(undefined);
        };

        const toggleEmphasis = (newEmphasis, color) => {
            switch (newEmphasis) {
                case F: {
                    setForegroundColor(color);
                    setBackgroundColor(WHITE_COLOR);
                    break;
                }
                case B_NOT_F: {
                    setForegroundColor(WHITE_COLOR);
                    setBackgroundColor(color);
                    break;
                }
                default: {
                    setForegroundColor(undefined);
                    setBackgroundColor(undefined);
                }
            }
            setEmphasis(newEmphasis);
        };

        const updatedArgs = {
            ...args,
            ...{
                combinedCoordsArgs,
                ...{
                    foreground: {
                        field: FOREGROUND_BACKGROUND,
                        value: F,
                        ...{color: foregroundColor},
                    },
                    background: {
                        ...combinedCoordsArgs.background,
                        ...{color: backgroundColor},
                    },
                },
            },
        };

        const backgroundEmphasis =
            foregroundColor === WHITE_COLOR && backgroundColor !== WHITE_COLOR;

        const foregroundEmphasis =
            backgroundColor === WHITE_COLOR && foregroundColor !== WHITE_COLOR;

        return (
            <div className="fgbg-story">
                <ParallelPlotsFgbgComponent
                    args={updatedArgs}
                    layout={COMBINED}
                    config={configParallelCoords}
                    type={PARCOORDS}
                />
                <RadioGroup className="fgbg-radios" label="Toggle Emphasis">
                    <div>
                        <Radio
                            label={`${F} (black)`}
                            onChange={() => {
                                toggleEmphasis(F, BLACK_COLOR);
                            }}
                            value={F}
                            checked={
                                foregroundEmphasis &&
                                foregroundColor === BLACK_COLOR
                            }
                        />
                        <Radio
                            label={`${F} (colors)`}
                            onChange={() => {
                                toggleEmphasis(F, undefined);
                            }}
                            value={F}
                            checked={
                                foregroundEmphasis &&
                                foregroundColor === undefined
                            }
                        />
                        <Radio
                            label={`${B_NOT_F} (black)`}
                            onChange={() => {
                                toggleEmphasis(B_NOT_F, BLACK_COLOR);
                            }}
                            value={B_NOT_F}
                            checked={
                                backgroundEmphasis &&
                                backgroundColor === BLACK_COLOR
                            }
                        />
                        <Radio
                            label={`${B_NOT_F} (colors)`}
                            onChange={() => {
                                toggleEmphasis(B_NOT_F, undefined);
                            }}
                            value={B_NOT_F}
                            checked={
                                backgroundEmphasis &&
                                backgroundColor === undefined
                            }
                        />
                        <Radio
                            label="None"
                            onChange={toggleEmphasis}
                            value={undefined}
                            checked={
                                !emphasis &&
                                !foregroundEmphasis &&
                                !backgroundEmphasis
                            }
                        />
                    </div>
                </RadioGroup>
                <div className="groups-list">
                    <RadioGroup className="fgbg-radios" label={`${F} color`}>
                        <div>
                            <Radio
                                label="Normal"
                                onChange={handleForeground}
                                value={NORMAL}
                                checked={!foregroundColor}
                            />
                            <Radio
                                label="Black"
                                onChange={handleForeground}
                                value={BLACK}
                                checked={foregroundColor === BLACK_COLOR}
                            />
                            <Radio
                                label="White"
                                onChange={handleForeground}
                                value={WHITE}
                                checked={foregroundColor === WHITE_COLOR}
                            />
                        </div>
                    </RadioGroup>
                    <RadioGroup
                        className="fgbg-radios"
                        label={`${B_NOT_F} color`}
                    >
                        <div>
                            <Radio
                                label="Normal"
                                onChange={handleBackground}
                                value={NORMAL}
                                checked={!backgroundColor}
                            />
                            <Radio
                                label="Black"
                                onChange={handleBackground}
                                value={BLACK}
                                checked={backgroundColor === BLACK_COLOR}
                            />
                            <Radio
                                label="White"
                                onChange={handleBackground}
                                value={WHITE}
                                checked={backgroundColor === WHITE_COLOR}
                            />
                        </div>
                    </RadioGroup>
                </div>
            </div>
        );
    },
};

export const ParallelCoordinatesCombinedWhiteBackground = {
    args: {...argsParallelCoords, ...combinedCoordsArgs},
    render: (args) => {
        return (
            <ParallelPlotsFgbgComponent
                args={args}
                layout={COMBINED}
                config={configParallelCoords}
                type={PARCOORDS}
            />
        );
    },
};

export const ParallelCoordinatesCombinedBlackBackground = {
    args: {
        ...argsParallelCoords,
        ...{
            combinedCoordsArgs,
            ...{
                background: {
                    ...combinedCoordsArgs.background,
                    ...{color: '#000000'},
                },
            },
        },
    },
    render: (args) => {
        return (
            <ParallelPlotsFgbgComponent
                args={args}
                layout={COMBINED}
                config={configParallelCoords}
                type={PARCOORDS}
            />
        );
    },
};

export const ParallelCoordinatesCombinedToggleBackground = {
    args: {
        ...argsParallelCoords,
    },
    render: (args) => {
        const [backgroundColor, setBackgroundColor] = useState(WHITE_COLOR);

        const handleToggle = (color) => {
            setBackgroundColor(color);
        };

        const updatedArgs = {
            ...args,
            ...{
                combinedCoordsArgs,
                ...{
                    background: {
                        ...combinedCoordsArgs.background,
                        ...{color: backgroundColor},
                    },
                },
            },
        };

        return (
            <div>
                <ParallelPlotsFgbgComponent
                    args={updatedArgs}
                    layout={COMBINED}
                    config={configParallelCoords}
                    type={PARCOORDS}
                />

                <button
                    onMouseEnter={() => {
                        handleToggle(BLACK_COLOR);
                    }}
                    onMouseLeave={() => {
                        handleToggle(WHITE_COLOR);
                    }}
                    className={`toggle-button ${
                        backgroundColor === WHITE_COLOR ? 'white' : 'black'
                    }`}
                >
                    {B_NOT_F}
                </button>
            </div>
        );
    },
};

export const ParallelCoordinatesCombinedOptionsBackground = {
    args: {
        ...argsParallelCoordsOptions,
    },
    render: (args) => {
        const [backgroundColor, setBackgroundColor] = useState(undefined);

        const handleToggle = (evt) => {
            setBackgroundColor(getBackgroundColor(evt.target.value));
        };

        const updatedArgs = {
            ...args,
            ...{
                combinedCoordsArgs,
                ...{
                    background: {
                        ...combinedCoordsArgs.background,
                        ...{color: backgroundColor},
                    },
                },
            },
        };

        return (
            <div>
                <ParallelPlotsFgbgComponent
                    args={updatedArgs}
                    layout={COMBINED}
                    config={configParallelCoords}
                    type={PARCOORDS}
                />
                <RadioGroup className="fgbg-radios" label={`${B_NOT_F} color`}>
                    <div>
                        <Radio
                            label="Normal"
                            onChange={handleToggle}
                            value={NORMAL}
                            checked={!backgroundColor}
                        />
                        <Radio
                            label="White"
                            onChange={handleToggle}
                            value={WHITE}
                            checked={backgroundColor === WHITE_COLOR}
                        />
                        <Radio
                            label="Black"
                            onChange={handleToggle}
                            value={BLACK}
                            checked={backgroundColor === BLACK_COLOR}
                        />
                    </div>
                </RadioGroup>
            </div>
        );
    },
};
