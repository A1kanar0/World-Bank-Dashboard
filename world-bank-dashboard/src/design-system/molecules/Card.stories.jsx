import Card from "./Card";
export default {
    title: "Design System/Molecules/Card",
    parameters: {
        docs: { description: { component: "Контейнер поверхні; as, variant, padding, children." } },
    },
    component: Card,
    args: { children: "Вміст картки", padding: "md", variant: "surface" },
    argTypes: {
        padding: { control: "select", options: ["sm", "md", "lg"] },
        variant: { control: "select", options: ["surface", "inset"] },
    },
};
export const Default = {};
export const Inset = { args: { variant: "inset" } };
export const Compact = { args: { padding: "sm" } };
