const createFormatNumber = (localeFormat) => (d) =>
    Number(d).toLocaleString('en-us', localeFormat);

export const formatters = {
    Gathering: {
        size: (d) => `${d} ppl`,
    },
    Trip: {
        travel_distance_km: createFormatNumber({
            // Make users locale dynamic
            style: 'unit',
            unit: 'kilometer',
            unitDisplay: 'short',
            maximumFractionDigits: 1,
        }),
        travel_duration_minutes: createFormatNumber({
            // Make users locale dynamic
            style: 'unit',
            unit: 'minute',
            unitDisplay: 'short',
            maximumFractionDigits: 1,
        }),
    },
    Purchase: {
        price: createFormatNumber({
            style: 'currency',
            currency: 'USD',
        }),
    },
};
