import { Page } from "./Layout";
export default {
    title: "Design System/Layout/Page",
    parameters: {
        docs: { description: { component: "Контейнер main; columns?, children, className." } },
    },
    component: Page,
    args: { children: "Контент сторінки", columns: 3 },
};
export const Default = {};
