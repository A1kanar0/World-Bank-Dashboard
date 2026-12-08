export default function Select({
    size = "md",
    className = "",
    invalid = false,
    children,
    ...props
}) {
    return (
        <select
            {...props}
            aria-invalid={invalid || undefined}
            data-size={size}
            className={`ds-control ${className}`}
        >
            {children}
        </select>
    );
}
