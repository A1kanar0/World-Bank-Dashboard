import Card from "./Card";
import Button from "../atoms/Button";
import Text from "../atoms/Text";
export default function NumberStepper({
    title,
    value,
    min = 0,
    max = 100,
    step = 1,
    initialValue = min,
    onChange,
}) {
    return (
        <Card className="ds-kpi">
            <div
                className="ds-row"
                data-justify="between"
            >
                <Text
                    size="xs"
                    tone="muted"
                    weight="medium"
                    uppercase
                >
                    {title}
                </Text>
                <Button
                    variant="link"
                    onClick={() => onChange(Math.max(min, Math.min(max, initialValue)))}
                >
                    Скинути
                </Button>
            </div>
            <div
                className="ds-counter ds-row"
                data-justify="between"
            >
                <Button
                    size="icon"
                    aria-label="Зменшити"
                    disabled={value <= min}
                    onClick={() => onChange(Math.max(min, value - step))}
                >
                    −
                </Button>
                <Text
                    size="lg"
                    weight="bold"
                >
                    {value}
                </Text>
                <Button
                    size="icon"
                    aria-label="Збільшити"
                    disabled={value >= max}
                    onClick={() => onChange(Math.min(max, value + step))}
                >
                    +
                </Button>
            </div>
        </Card>
    );
}
