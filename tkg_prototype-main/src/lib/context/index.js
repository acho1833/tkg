export const getIndexAndList = (id, list = []) => {
    const updatedList = [...list];

    const index = updatedList.findIndex((item) => item.id === id);

    return {index, list: updatedList};
};

export const getQueriesList = (queryData = []) => {
    const queryList = [];

    if (Array.isArray(queryData)) {
        const items = queryData.map((queryItem) => {
            let firstLine = '';
            let query = '';

            const parts = queryItem.split('\n\n');

            if (parts.length > 1) {
                // If splitting on \n\n worked, it's presumed that the first part is the comment-question,
                // so use that for the firstLine and the rest for the query
                firstLine = parts[0];
                query = parts[1];
            } else {
                // If splitting on \n\n didn't work, it's presumed that there isn't a comment-question at the start,
                // so just use the first line of the query as the firstLine and the whole thing for the query
                const lines = queryItem.split('\n');

                if (lines.length) {
                    firstLine = lines[0];
                    query = queryItem;
                }
            }

            return {firstLine, query};
        });

        items.forEach((item) => {
            if (item.firstLine.indexOf('// ') === 0) {
                // The firstLine is a comment-question.
                const question = item.firstLine.slice(3);

                const questionInList = queryList.find(
                    (queryItem) => queryItem.value === question
                );

                // If the question is already in the queryList, add the query as an option
                if (questionInList) {
                    if (questionInList.options) {
                        questionInList.options.push({value: item.query});
                    } else {
                        questionInList.options = [{value: item.query}];
                    }
                } else {
                    // If the question isn't already in the queryList, add the question and query as a
                    // a new item in the queryList
                    queryList.push({
                        value: question,
                        options: [{value: item.query}],
                    });
                }
            } else {
                // No comment-question at start -- the whole string is assumed to be the query,
                // and the firstLine prop is the first line of the query. So just add it to the
                // queryList as is.
                queryList.push({
                    value: item.firstLine,
                    options: [{value: item.query}],
                });
            }
        });
    }

    return queryList;
};
