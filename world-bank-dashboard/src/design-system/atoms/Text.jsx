export default function Text({
    as: Component = "span",
    tone,
    size,
    weight,
    uppercase,
    mono,
    className = "",
    ...props
}) {
    return (
        <Component
            {...props}
            className={`ds-text ${className}`}
            data-tone={tone}
            data-size={size}
            data-weight={weight}
            data-uppercase={uppercase}
            data-mono={mono}
        />
    );
}
