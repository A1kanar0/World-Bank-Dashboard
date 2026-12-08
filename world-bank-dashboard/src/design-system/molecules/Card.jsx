export default function Card({
    as: Component = "div",
    padding = "md",
    variant = "surface",
    className = "",
    ...props
}) {
    return (
        <Component
            {...props}
            data-padding={padding}
            data-variant={variant}
            className={`ds-card ${className}`}
        />
    );
}
