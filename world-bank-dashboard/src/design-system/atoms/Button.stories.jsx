import Button from "./Button";
export default {
    title: "Design System/Atoms/Button",
    parameters: {
        docs: {
            description: {
                component:
                    "Універсальна кнопка або посилання через as; variant, size, selected та нативні disabled/onClick/type.",
            },
        },
    },
    component: Button,
    args: { children: "Застосувати", variant: "secondary", size: "md" },
    argTypes: {
        variant: {
            control: "select",
            options: ["primary", "secondary", "soft", "danger", "ghost", "link", "star"],
        },
        size: { control: "select", options: ["md", "sm", "icon", "bare"] },
    },
};
export const Default = {};
export const Primary = { args: { variant: "primary" } };
export const Danger = { args: { variant: "danger" } };
export const Disabled = { args: { disabled: true } };
export const Icon = { args: { size: "icon", children: "+" } };
