import { KpiCard as UiKpiCard } from "../design-system";
import { formatGdp, formatPopulation, formatPercent, formatNumber } from "../utils/formatters";
export default function KpiCard({ title, value, change, type }) {
    const formatted = type === "currency" ? formatGdp(value) : type === "population" ? formatPopulation(value) : type === "number" ? formatNumber(value) : `${value} р.`;
    return <UiKpiCard title={title} value={formatted} change={formatPercent(change)} tone={change >= 0 ? "success" : "danger"} />;
}
