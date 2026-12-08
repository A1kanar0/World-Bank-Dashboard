import Badge from "./Badge";
export default {
    title: "Design System/Atoms/Badge",
    parameters: {
        docs: {
            description: {
                component:
                    "Статусний індикатор; variant (neutral/primary/success/danger), size та children.",
            },
        },
    },
    component: Badge,
    args: { children: "+3.2%", variant: "success" },
    argTypes: {
        variant: { control: "select", options: ["neutral", "primary", "success", "danger"] },
    },
};
export const Default = {};
export const Negative = { args: { variant: "danger", children: "−2.1%" } };
export const Neutral = { args: { variant: "neutral" } };
export const Small = { args: { variant: "primary", size: "sm" } };
