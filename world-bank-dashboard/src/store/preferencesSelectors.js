export const selectIsDark = (state) => state.isDark;
export const selectFavorites = (state) => state.favorites;
export const selectChartType = (state) => state.chartType;
export const selectChartMode = (state) => state.chartMode;

export const makeSelectIsFavorite = (code) => (state) => state.favorites.includes(code);