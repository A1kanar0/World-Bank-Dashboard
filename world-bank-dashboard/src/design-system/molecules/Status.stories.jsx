import Status from "./Status";
export default {
    title: "Design System/Molecules/Status",
    parameters: {
        docs: {
            description: { component: "Повідомлення empty/loading/danger; variant, children." },
        },
    },
    component: Status,
    args: { variant: "empty", children: "Дані відсутні" },
    argTypes: { variant: { control: "select", options: ["empty", "loading", "danger"] } },
};
export const Default = {};
export const Loading = { args: { variant: "loading", children: "Завантаження..." } };
export const Error = { args: { variant: "danger", children: "Помилка завантаження" } };
