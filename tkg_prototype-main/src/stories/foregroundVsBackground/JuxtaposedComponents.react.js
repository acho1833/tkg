import React from 'react';

export const JuxtaposedComponents = (props) => {
    const {
        component: RenderComponent,
        args,
        type,
        config,
        classes = [],
    } = props;

    const {foreground, background} = args;

    return (
        <div
            className={`juxtaposed${
                classes.length ? ` ${classes.join(' ')}` : ''
            }`}
        >
            <IndividualComponent
                label="Foreground"
                component={RenderComponent}
                args={args}
                data={foreground}
                type={type}
                config={config}
            />
            <IndividualComponent
                label="Background"
                component={RenderComponent}
                args={args}
                data={background}
                type={type}
                config={config}
            />
        </div>
    );
};

const IndividualComponent = (props) => {
    const {label, component: RenderComponent, args, data, type, config} = props;

    return (
        <div className="individual-component">
            <div>
                <RenderComponent
                    args={{...args, data}}
                    type={type}
                    config={config}
                />
                <div className="individual-label">{label}</div>
            </div>
        </div>
    );
};
