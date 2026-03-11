/* eslint no-magic-numbers: 0 */
import React, { useState } from 'react';

import { TkgDashPrototype } from '../lib';

const App = () => {

    const [state, setState] = useState({value:'', label:'Type Here'});
    const setProps = (newProps) => {
            setState(newProps);
        };

    return (
        <div>
            <TkgDashPrototype
                setProps={setProps}
                {...state}
            />
        </div>
    )
};


export default App;
