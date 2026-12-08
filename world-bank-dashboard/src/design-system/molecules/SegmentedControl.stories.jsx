import SegmentedControl from "./SegmentedControl";
import { useState } from "react";

function Interactive(args) {
    const [value, setValue] = useState(args.value);
    return (
        <SegmentedControl
            {...args}
            value={value}
            onChange={setValue}
        />
    );
}
export default {
    title: "Design System/Molecules/SegmentedControl",
    parameters: {
        docs: {
            description: {
                component:
                    "Керований перемикач; value, options [{value,label,disabled?}], onChange, label, disabled.",
            },
        },
    },
    component: SegmentedControl,
    args: {
        label: "Тип",
        value: "a",
        options: [
            { value: "a", label: "Стовпчики" },
            { value: "b", label: "Лінія" },
        ],
    },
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
export const Disabled = {
    args: { disabled: true },
    render: (args) => (
        <Interactive
            key={args.value}
            {...args}
        />
    ),
};
