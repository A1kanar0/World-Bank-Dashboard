import NumberStepper from "./NumberStepper";
import { useState } from "react";

function Interactive(args) {
    const [value, setValue] = useState(args.value);
    return (
        <NumberStepper
            {...args}
            value={value}
            onChange={setValue}
        />
    );
}
export default {
    title: "Design System/Molecules/NumberStepper",
    parameters: {
        docs: {
            description: {
                component:
                    "Керований степер; title, value, min, max, step, initialValue, onChange.",
            },
        },
    },
    component: NumberStepper,
    args: { title: "Рік", value: 2020, min: 1960, max: 2025, initialValue: 2020 },
    argTypes: {},
};
export const Default = {
    render: (args) => (
        <Interactive
            key={args.value}
            {...args}
        />
    ),
};
export const Minimum = {
    args: { value: 1960 },
    render: (args) => (
        <Interactive
            key={args.value}
            {...args}
        />
    ),
};
export const Maximum = {
    args: { value: 2025 },
    render: (args) => (
        <Interactive
            key={args.value}
            {...args}
        />
    ),
};
