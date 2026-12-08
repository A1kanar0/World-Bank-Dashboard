import { create } from "zustand";
import { persist } from "zustand/middleware";

export const usePreferencesStore = create(
    persist(
        (set) => ({
            isDark: true,
            favorites: [],
            chartType: "bar",
            chartMode: "countries",

            toggleTheme: () => set((state) => ({ isDark: !state.isDark })),

            toggleFavorite: (code) =>
                set((state) => ({
                    favorites: state.favorites.includes(code)
                        ? state.favorites.filter((c) => c !== code)
                        : [...state.favorites, code],
                })),

            setChartType: (chartType) => set({ chartType }),
            setChartMode: (chartMode) => set({ chartMode }),
        }),
        {
            name: "wb-preferences-store",
            partialize: (state) => ({
                isDark: state.isDark,
                favorites: state.favorites,
                chartType: state.chartType,
                chartMode: state.chartMode,
            }),
        }
    )
);