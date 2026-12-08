import { create } from "zustand";
import { DEFAULT_FILTERS, DEFAULT_YEAR } from "../constants/filterConstants";

export const useDashboardStore = create((set) => ({
    filters: DEFAULT_FILTERS,
    year: DEFAULT_YEAR,

    updateFilters: (patch) =>
        set((state) => ({ filters: { ...state.filters, ...patch } })),

    resetFilters: () => set({ filters: DEFAULT_FILTERS }),

    setYear: (year) => set({ year }),
}));