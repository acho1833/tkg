import React, {useState, useEffect, useContext} from 'react';
import {faSave} from '@fortawesome/free-solid-svg-icons';
import {QueryContext} from '../../../../../context/QueryContext.react';
import {FeatureDropdown} from '../../../../selects';

import './savedQueries.css';

export const SavedQueries = (props) => {
    const {disabled, queryChangedTrigger, onSelect} = props;

    const [selectedQuestion, setSelectedQuestion] = useState();
    const [selectedQuery, setSelectedQuery] = useState();

    const {savedQueries} = useContext(QueryContext);

    useEffect(() => {
        if (queryChangedTrigger) {
            setSelectedQuery();
            setSelectedQuestion();
        }
    }, [queryChangedTrigger]);

    const handleSubmit = (selection) => {
        if (onSelect) {
            let commentQuestion = '';

            const index = selection.option.value.indexOf(selection.item.value);

            // If the item.value isn't a line within the query, then assume its the comment-question
            if (index < 0) {
                commentQuestion = `// ${selection.item.value}\n\n`;
            }

            const value = {
                target: {value: `${commentQuestion}${selection.option.value}`},
            };

            setSelectedQuery(selection.option);
            setSelectedQuestion(selection.item);
            onSelect(value);
        }
    };

    const noSavedQueries = !(savedQueries && savedQueries.length);

    return (
        <div className="saved-queries">
            <FeatureDropdown
                label="Select Saved Query"
                icon={faSave}
                selectedOption={selectedQuestion}
                selectedSuboption={selectedQuery}
                options={savedQueries}
                onSelect={handleSubmit}
                classes={['saved-queries-menu']}
                disabled={disabled || noSavedQueries}
                noUnset={true}
                title={noSavedQueries && 'No queries saved yet'}
            />
        </div>
    );
};
