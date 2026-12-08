import KpiCard from "./KpiCard";
export default {
    title: "Design System/Molecules/KpiCard",
    parameters: {
        docs: {
            description: {
                component:
                    "Картка метрики; title, value, необов’язкові change і tone. Дані передаються відформатованими.",
            },
        },
    },
    component: KpiCard,
    args: { title: "Загальний показник", value: "$105.4 Трлн", change: "+3.2%", tone: "success" },
    argTypes: { tone: { control: "select", options: ["success", "danger", "neutral", "primary"] } },
};
export const Default = {};
export const Negative = { args: { tone: "danger", change: "−2.1%" } };
export const WithoutChange = { args: { change: null } };
