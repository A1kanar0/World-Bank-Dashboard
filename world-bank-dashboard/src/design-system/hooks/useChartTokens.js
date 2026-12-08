import { useMemo } from "react";
// Recharts expects numbers for geometry; CSS remains the single source of truth.
export function useChartTokens() {
    return useMemo(() => {
        const css = getComputedStyle(document.documentElement);
        const read = (name) => css.getPropertyValue(name).trim();
        const num = (name) => Number.parseFloat(read(name));
        return {
            radius: num("--radius-md"),
            fontXs: num("--font-xs"),
            font2xs: num("--font-2xs"),
            legendSize: num("--font-chart-legend"),
            angle: num("--chart-axis-angle"),
            axisHeight: num("--chart-axis-height"),
            space2: num("--space-2"),
            space4: num("--space-4"),
            dash: read("--chart-dash"),
            stroke: num("--chart-stroke"),
            dot: num("--chart-dot"),
            pieRadius: read("--chart-pie-radius"),
            barRadius: num("--chart-bar-radius"),
            seriesCount: num("--chart-series-count"),
        };
    }, []);
}
