import { Card, Text, Stack, Row } from "./index";
const colors = [
    "primary",
    "accent",
    "canvas",
    "surface",
    "inset",
    "text",
    "muted",
    "border",
    "success",
    "danger",
    "warning",
];
function Tokens() {
    return (
        <Stack>
            {colors.map((name) => (
                <Card
                    key={name}
                    padding="sm"
                >
                    <Row>
                        <span
                            aria-hidden="true"
                            className="ds-token-swatch"
                            style={{ background: `var(--${name})` }}
                        />
                        <Text
                            mono
                            size="xs"
                        >
                            --{name}
                        </Text>
                    </Row>
                </Card>
            ))}
            <Text
                size="2xl"
                weight="bold"
            >
                Типографіка
            </Text>
            <Text size="xs">Текст xs</Text>
            <Text size="sm">Текст sm</Text>
        </Stack>
    );
}
export default {
    title: "Design System/Tokens",
    component: Tokens,
    parameters: {
        docs: {
            description: {
                component: "Семантичні токени автоматично змінюються через перемикач теми.",
            },
        },
    },
};
export const Palette = {};
