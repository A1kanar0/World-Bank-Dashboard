import { Shell } from "./Layout";
export default {
    title: "Design System/Layout/Shell",
    parameters: {
        docs: {
            description: {
                component: "Кореневий тематичний контейнер; theme (light/dark), children.",
            },
        },
    },
    component: Shell,
    args: { children: "Контент", theme: "dark" },
};
export const Default = {};
