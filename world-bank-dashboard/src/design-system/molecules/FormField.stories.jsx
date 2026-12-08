import FormField from "./FormField";
import Input from "../atoms/Input";
export default {
    title: "Design System/Molecules/FormField",
    parameters: {
        docs: {
            description: {
                component:
                    "Поле з підписом; label, один Input/Select як children, error; автоматично створює id та зв’язок з помилкою.",
            },
        },
    },
    component: FormField,
    args: { label: "Назва", children: <Input placeholder="Введіть назву" /> },
    argTypes: {},
};
export const Default = {};
export const Invalid = { args: { error: "Обов’язкове поле" } };
export const Disabled = { args: { children: <Input disabled /> } };
