export const TOP_N = 10;

const toBillions = (value) => Math.round(value / 1e7) / 100;

export function buildChartData(countries, mode = "countries") {
    if (!Array.isArray(countries) || countries.length === 0) return [];

    if (mode === "regions") {
        const totals = new Map();
        for (const country of countries) {
            const region = country.region || "Інші";
            totals.set(region, (totals.get(region) || 0) + country.value);
        }
        return [...totals.entries()]
            .map(([name, value]) => ({ name, value: toBillions(value) }))
            .sort((a, b) => b.value - a.value);
    }

    return [...countries]
        .sort((a, b) => b.value - a.value)
        .slice(0, TOP_N)
        .map((country) => ({ name: country.name, value: toBillions(country.value) }));
}