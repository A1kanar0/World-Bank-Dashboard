import { Header } from "./Layout";
export default {
    title: "Design System/Layout/Header",
    parameters: {
        docs: { description: { component: "Контейнер заголовка; children та HTML props." } },
    },
    component: Header,
    args: { children: ["Логотип", "Навігація"] },
};
export const Default = {};
