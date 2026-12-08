export default function Badge({ variant = "neutral", size = "md", className = "", ...props }) {
    return (
        <span
            {...props}
            data-variant={variant}
            data-size={size}
            className={`ds-badge ${className}`}
        />
    );
}
