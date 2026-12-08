import Status from "../molecules/Status";
import { useChartTokens } from "../hooks/useChartTokens";
import {
    Bar,
    BarChart,
    CartesianGrid,
    Legend,
    Line,
    LineChart,
    Pie,
    PieChart,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from "recharts";

export default function DataChart({
    data,
    type = "bar",
    formatter,
    emptyMessage = "Немає даних для графіка.",
}) {
    const tokens = useChartTokens();
    if (!data || data.length === 0) {
        return <Status>{emptyMessage}</Status>;
    }

    const axisColor = "var(--muted)";
    const gridColor = "var(--chart-grid)";
    const textColor = "var(--text)";

    const tooltipProps = {
        formatter,
        contentStyle: {
            backgroundColor: "var(--surface)",
            border: `var(--border-width) solid ${gridColor}`,
            borderRadius: tokens.radius,
            fontSize: tokens.fontXs,
        },
        labelStyle: { color: textColor },
        itemStyle: { color: textColor },
    };

    const xAxisProps = {
        dataKey: "name",
        interval: 0,
        angle: tokens.angle,
        textAnchor: "end",
        height: tokens.axisHeight,
        tick: { fill: axisColor, fontSize: tokens.font2xs },
        stroke: gridColor,
    };

    const yAxisProps = { tick: { fill: axisColor, fontSize: tokens.font2xs }, stroke: gridColor };

    let chart;

    if (type === "line") {
        chart = (
            <LineChart
                data={data}
                margin={{ top: tokens.space2, right: tokens.space4, left: 0, bottom: 0 }}
            >
                <CartesianGrid
                    strokeDasharray={tokens.dash}
                    stroke={gridColor}
                />
                <XAxis {...xAxisProps} />
                <YAxis {...yAxisProps} />
                <Tooltip {...tooltipProps} />
                <Line
                    type="monotone"
                    dataKey="value"
                    stroke="var(--accent)"
                    strokeWidth={tokens.stroke}
                    dot={{ r: tokens.dot }}
                />
            </LineChart>
        );
    } else if (type === "pie") {
        const pieData = data.map((item, index) => ({
            ...item,
            fill: `var(--chart-${(index % tokens.seriesCount) + 1})`,
        }));
        chart = (
            <PieChart>
                <Pie
                    data={pieData}
                    dataKey="value"
                    nameKey="name"
                    outerRadius={tokens.pieRadius}
                />
                <Tooltip {...tooltipProps} />
                <Legend wrapperStyle={{ fontSize: tokens.legendSize, color: axisColor }} />
            </PieChart>
        );
    } else {
        chart = (
            <BarChart
                data={data}
                margin={{ top: tokens.space2, right: tokens.space4, left: 0, bottom: 0 }}
            >
                <CartesianGrid
                    strokeDasharray={tokens.dash}
                    stroke={gridColor}
                />
                <XAxis {...xAxisProps} />
                <YAxis {...yAxisProps} />
                <Tooltip
                    {...tooltipProps}
                    cursor={{ fill: "var(--chart-cursor)" }}
                />
                <Bar
                    dataKey="value"
                    fill="var(--accent)"
                    radius={[tokens.barRadius, tokens.barRadius, 0, 0]}
                />
            </BarChart>
        );
    }

    return (
        <div className="ds-chart">
            <ResponsiveContainer
                width="100%"
                height="100%"
            >
                {chart}
            </ResponsiveContainer>
        </div>
    );
}
