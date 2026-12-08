import Card from "./Card";
import Text from "../atoms/Text";
import Badge from "../atoms/Badge";

export default function KpiCard({ title, value, change, tone = "neutral" }) {
    return (
        <Card className="ds-kpi">
            <Text
                size="xs"
                tone="muted"
                weight="medium"
                uppercase
            >
                {title}
            </Text>
            <div className="ds-kpi-value">
                <Text
                    size="2xl"
                    weight="bold"
                >
                    {value}
                </Text>
                {change != null && <Badge variant={tone}>{change}</Badge>}
            </div>
        </Card>
    );
}
