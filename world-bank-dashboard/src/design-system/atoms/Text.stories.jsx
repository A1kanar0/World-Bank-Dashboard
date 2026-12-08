import Text from "./Text";
export default {
    title: "Design System/Atoms/Text",
    parameters: {
        docs: {
            description: {
                component: "Типографічний примітив; as, tone, size, weight, uppercase, mono.",
            },
        },
    },
    component: Text,
    args: { children: "Приклад тексту", size: "sm" },
    argTypes: {
        tone: { control: "select", options: ["muted", "primary", "warning", "secondary"] },
        size: { control: "select", options: ["xs", "sm", "lg", "xl", "2xl", "4xl"] },
    },
};
export const Default = {};
export const Heading = { args: { as: "h2", size: "2xl", weight: "bold" } };
export const Muted = { args: { tone: "muted", uppercase: true } };
