import { useMemo } from "react";
import {
    useDashboardStore,
    selectYear,
    selectFilters,
    usePreferencesStore,
    selectFavorites,
} from "../store";
import { fetchWorldBankData } from "../services/worldBankApi";
import { useFetch } from "./useFetch";
import { useDebounce } from "./useDebounce";
import { DEFAULT_FILTERS } from "../constants/filterConstants";

export function useDashboardData() {
    const year = useDashboardStore(selectYear);
    const filters = useDashboardStore(selectFilters);
    const favorites = usePreferencesStore(selectFavorites);

    const debouncedFilters = useDebounce(filters, 400);

    const { data: rawCountries, loading, error } = useFetch(
        (signal) => fetchWorldBankData("NY.GDP.MKTP.CD", year, signal),
        [year]
    );
    const { data: rawPrevCountries, error: prevError } = useFetch(
        (signal) => fetchWorldBankData("NY.GDP.MKTP.CD", year - 1, signal),
        [year]
    );

    const countries = useMemo(() => rawCountries || [], [rawCountries]);
    const prevCountries = useMemo(() => rawPrevCountries || [], [rawPrevCountries]);

    const processedCountries = useMemo(() => {
        const query = (debouncedFilters.searchQuery || "").trim().toLowerCase();
        const selectedReg = (debouncedFilters.selectedRegion || DEFAULT_FILTERS.selectedRegion).trim();

        const filtered = countries.filter((c) => {
            const matchesSearch = !query || c.name.toLowerCase().includes(query);
            const matchesRegion = selectedReg === DEFAULT_FILTERS.selectedRegion || c.region === selectedReg;
            const matchesFavorite = !debouncedFilters.onlyFavorites || favorites.includes(c.id);
            return matchesSearch && matchesRegion && matchesFavorite;
        });

        return [...filtered].sort((a, b) => {
            const aVal = a[debouncedFilters.sortField];
            const bVal = b[debouncedFilters.sortField];

            if (typeof aVal === "string") {
                const res = aVal.localeCompare(bVal);
                return debouncedFilters.sortOrder === "asc" ? res : -res;
            }

            return debouncedFilters.sortOrder === "asc" ? aVal - bVal : bVal - aVal;
        });
    }, [countries, debouncedFilters, favorites]);

    const kpis = useMemo(() => {
        const totalGdp = processedCountries.reduce((acc, c) => acc + c.value, 0);
        const count = processedCountries.length;
        const avgGdp = count ? totalGdp / count : 0;

        const prevTotalGdp = prevCountries.reduce((acc, c) => acc + c.value, 0);
        const prevAvgGdp = prevCountries.length ? prevTotalGdp / prevCountries.length : 0;

        const isAllSelected = count > 0 && count === countries.length;

        let totalGdpChange = 0;
        let avgGdpChange = 0;

        if (isAllSelected && prevTotalGdp > 0) {
            totalGdpChange = Number((((totalGdp - prevTotalGdp) / prevTotalGdp) * 100).toFixed(1));
            avgGdpChange = Number((((avgGdp - prevAvgGdp) / prevAvgGdp) * 100).toFixed(1));
        }

        return [
            {
                key: "totalGdp",
                title: isAllSelected ? `Загальний ВВП (${year} vs ${year - 1})` : "Загальний ВВП обраних країн",
                value: totalGdp,
                change: totalGdpChange,
                type: "currency",
            },
            {
                key: "avgGdp",
                title: isAllSelected ? `Середній ВВП (${year} vs ${year - 1})` : "Середній ВВП на країну",
                value: avgGdp,
                change: avgGdpChange,
                type: "currency",
            },
            {
                key: "count",
                title: "Кількість підрахованих країн",
                value: count,
                change: 0,
                type: "number",
            },
        ];
    }, [processedCountries, countries.length, prevCountries, year]);

    return { year, countries, processedCountries, kpis, loading, error, prevError };
}