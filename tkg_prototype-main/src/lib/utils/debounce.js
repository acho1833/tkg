let timeout;

export const debounce = (callback, delay) => (value) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => {
        callback(value);
    }, delay);
};
