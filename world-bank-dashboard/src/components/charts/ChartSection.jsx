import { Card, Row, Text } from "../../design-system";
import { useMemo } from "react";
import {
    usePreferencesStore,
    selectChartType,
    selectChartMode,
} from "../../store";
import { buildChartData } from "../../utils/chartData";
import { CHART_MODES, CHART_TYPES } from "../../constants/filterConstants";
import ChartTypeSwitch from "./ChartTypeSwitch";
import GdpChart from "./GdpChart";

export default function ChartSection({ countries }) {
    const chartType = usePreferencesStore(selectChartType);
    const chartMode = usePreferencesStore(selectChartMode);
    const setChartType = usePreferencesStore((state) => state.setChartType);
    const setChartMode = usePreferencesStore((state) => state.setChartMode);

    const data = useMemo(() => buildChartData(countries, chartMode), [countries, chartMode]);

    return (
        <Card as="section" className="ds-full">
            <Row wrap justify="between" gap="3" className="ds-mb-4">
                <div>
                    <Text as="h2" size="sm" weight="bold">ВВП, млрд $</Text>
                    <Text as="p" size="xs" tone="muted">Графік враховує активні фільтри</Text>
                </div>

                <Row wrap gap="3">
                    <ChartTypeSwitch label="Що показувати" value={chartMode} options={CHART_MODES} onChange={setChartMode} />
                    <ChartTypeSwitch label="Тип графіка" value={chartType} options={CHART_TYPES} onChange={setChartType} />
                </Row>
            </Row>

            <GdpChart data={data} type={chartType} />
        </Card>
    );
}