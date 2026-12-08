import Select from "./Select";
export default {
    title: "Design System/Atoms/Select",
    parameters: {
        docs: {
            description: {
                component: "Нативний select; children — option, size, invalid, value/onChange.",
            },
        },
    },
    component: Select,
    args: {
        "aria-label": "Регіон",
        children: [<option key="a">Європа</option>, <option key="b">Азія</option>],
    },
    argTypes: { size: { control: "select", options: ["md", "lg"] } },
};
export const Default = {};
export const Disabled = { args: { disabled: true } };
export const Invalid = { args: { invalid: true } };
