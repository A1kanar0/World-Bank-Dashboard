import { Stack } from "./Layout";
export default {
    title: "Design System/Layout/Stack",
    parameters: {
        docs: { description: { component: "Вертикальна композиція; as, children, className." } },
    },
    component: Stack,
    args: { children: ["A", "B"] },
};
export const Default = {};
