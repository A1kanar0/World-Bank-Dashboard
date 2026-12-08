export const DEFAULT_FILTERS = {
    searchQuery: "",
    selectedRegion: "Всі",
    sortField: "value",
    sortOrder: "desc",
    onlyFavorites: false,
};

export const DEFAULT_YEAR = 2022;
export const MIN_YEAR = 2000;
export const MAX_YEAR = 2023;

export const CHART_TYPES = [
    { value: "bar", label: "Гістограма" },
    { value: "line", label: "Графік" },
    { value: "pie", label: "Секторна" },
];

export const CHART_MODES = [
    { value: "countries", label: "Топ-10 країн" },
    { value: "regions", label: "За регіонами" },
];