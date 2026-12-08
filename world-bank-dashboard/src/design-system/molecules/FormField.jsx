import { useId, cloneElement } from "react";

/** `children` must be one Input or Select element. */
export default function FormField({ label, children, error, className = "" }) {
    const generatedId = useId();
    const id = children.props.id || generatedId;
    const errorId = `${id}-error`;
    const describedBy = [children.props["aria-describedby"], error && errorId]
        .filter(Boolean)
        .join(" ");

    return (
        <div className={`ds-field ${className}`}>
            <label htmlFor={id}>{label}</label>
            {cloneElement(children, {
                id,
                ...(error ? { invalid: true } : {}),
                "aria-describedby": describedBy || undefined,
            })}
            {error && <small id={errorId}>{error}</small>}
        </div>
    );
}
