import { Page } from "../design-system";
import KpiCard from "../components/KpiCard";
import Counter from "../components/Counter";
import FilterPanel from "../components/CountryFilterList/FilterPanel";
import CountryContainer from "../components/CountryFilterList/CountryContainer";
import ChartSection from "../components/charts/ChartSection";
import { useDashboardData } from "../hooks/useDashboardData";
import { useDashboardStore } from "../store/useDashboardStore.js";
import { DEFAULT_YEAR, MAX_YEAR, MIN_YEAR } from "../constants/filterConstants";

export default function DashboardPage() {
    const { year, countries, processedCountries, kpis, loading, error, prevError } = useDashboardData();
    const setYear = useDashboardStore((state) => state.setYear);

    const showChart = !loading && !error && countries.length > 0;

    return (
        <Page columns={3}>
            {kpis.map((kpi) => (
                <KpiCard
                    key={kpi.key}
                    title={kpi.title}
                    value={kpi.value}
                    change={kpi.change}
                    type={kpi.type}
                />
            ))}

            <Counter
                title="Рік аналізу"
                value={year}
                initialValue={DEFAULT_YEAR}
                min={MIN_YEAR}
                max={MAX_YEAR}
                onChange={setYear}
            />

            <FilterPanel countries={countries} />

            {showChart && <ChartSection countries={processedCountries} />}

            <CountryContainer
                totalCount={countries.length}
                processedCountries={processedCountries}
                loading={loading}
                error={error}
                prevError={prevError}
                year={year}
            />
        </Page>
    );
}