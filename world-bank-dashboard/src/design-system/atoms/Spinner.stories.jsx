import Spinner from "./Spinner";
export default {
    title: "Design System/Atoms/Spinner",
    parameters: {
        docs: { description: { component: "Індикатор завантаження; size, label, decorative." } },
    },
    component: Spinner,
    args: { size: "md" },
    argTypes: { size: { control: "select", options: ["sm", "md"] } },
};
export const Default = {};
export const Small = { args: { size: "sm" } };
