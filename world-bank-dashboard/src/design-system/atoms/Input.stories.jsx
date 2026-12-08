import Input from "./Input";
export default {
    title: "Design System/Atoms/Input",
    parameters: {
        docs: {
            description: {
                component:
                    "Нативний input з size, invalid, value/defaultValue, onChange та іншими HTML props.",
            },
        },
    },
    component: Input,
    args: { placeholder: "Пошук", "aria-label": "Пошук" },
    argTypes: { size: { control: "select", options: ["md", "lg"] } },
};
export const Default = {};
export const Invalid = { args: { invalid: true, defaultValue: "Помилка" } };
export const Disabled = { args: { disabled: true } };
export const Large = { args: { size: "lg" } };
