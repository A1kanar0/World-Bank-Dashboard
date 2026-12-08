import { useState } from "react";
import { NumberStepper } from "../design-system";
export default function Counter({ title = "Лічильник", value: controlledValue, initialValue = 1, min = 0, max = 100, step = 1, onChange }) {
    const [internalValue, setInternalValue] = useState(initialValue);
    const value = controlledValue ?? internalValue;
    function updateValue(next) { if (controlledValue === undefined) setInternalValue(next); onChange?.(next); }
    return <NumberStepper {...{ title, value, initialValue, min, max, step }} onChange={updateValue} />;
}
