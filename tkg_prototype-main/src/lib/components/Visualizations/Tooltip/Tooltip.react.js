import React, {useState, useEffect} from 'react';

import {getLabel} from '../../../utils/index.js';
import {debounce} from '../../../utils/debounce.js';

import './tooltip.css';

const defaultGetBody = (d) =>
    Object.entries(d.data)
        .sort(([a], [b]) => a.localeCompare(b))
        .filter(([k]) => !k.startsWith('_'));

export const createTooltipHandler = ({
    updateTooltip,
    getTitle,
    getBody = defaultGetBody,
}) => {
    const updateTooltipDelayed = debounce(updateTooltip, 500);

    return (pos, d) => {
        if (pos === undefined || d === undefined) {
            updateTooltipDelayed(undefined); // comment this line to make the tooltip never disappear
        } else {
            updateTooltipDelayed({
                ...pos,
                title: getTitle(d),
                body: getBody(d),
                label: getLabel(d.data),
            });
        }
    };
};

const CONTRACTED_TOOLTIP_SIZE = 150;
const EXPANDED_TOOLTIP_SIZE = 300;

export const Tooltip = ({
    x,
    y,
    offset = 0,
    title,
    body,
    label,
    width,
    height,
}) => {
    const [expanded, setExpanded] = useState(false);

    useEffect(() => {
        setExpanded(false);
    }, [body]);

    const handleClick = () => {
        setExpanded(true);
    };

    const hAlignRight = x + EXPANDED_TOOLTIP_SIZE > width;
    const vAlignBottom = y + EXPANDED_TOOLTIP_SIZE > height;
    const size = expanded ? EXPANDED_TOOLTIP_SIZE : CONTRACTED_TOOLTIP_SIZE;

    return (
        <foreignObject
            className={`tooltip ${hAlignRight ? 'right' : ''} ${vAlignBottom ? 'bottom' : ''}`}
            x={x + (hAlignRight ? -size - offset : offset)}
            y={y + (vAlignBottom ? -size + offset : -offset)}
            width={size}
            height={size}
        >
            <div className="parent" style={{width: size, height: size}}>
                <div onClick={handleClick}>
                    <div
                        className="title"
                        style={{fontWeight: expanded && 'bold'}}
                    >
                        {expanded
                            ? `${title || ''} (${label})`
                            : title || label}
                    </div>
                    {expanded && body && (
                        <div className="body">
                            <table>
                                <tbody>
                                    {body.map(([k, v]) => (
                                        <tr key={k}>
                                            <td>{k}</td>
                                            <td>{v}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>
        </foreignObject>
    );
};
