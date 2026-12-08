import Checkbox from "./Checkbox";
export default {
    title: "Design System/Atoms/Checkbox",
    parameters: {
        docs: {
            description: {
                component:
                    "Нативний checkbox; checked/defaultChecked, disabled, onChange та HTML props.",
            },
        },
    },
    component: Checkbox,
    args: { "aria-label": "Обране" },
    argTypes: {},
};
export const Default = {};
export const Checked = { args: { defaultChecked: true } };
export const Disabled = { args: { disabled: true } };
