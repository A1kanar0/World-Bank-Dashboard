import { Grid } from "./Layout";
export default {
    title: "Design System/Layout/Grid",
    parameters: {
        docs: {
            description: { component: "Адаптивна сітка; columns (2/3), children, className." },
        },
    },
    component: Grid,
    args: { columns: 3, children: ["A", "B", "C"] },
};
export const Default = {};
