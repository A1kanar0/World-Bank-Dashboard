export default function Input({ size = "md", className = "", invalid = false, ...props }) {
    return (
        <input
            {...props}
            aria-invalid={invalid || undefined}
            data-size={size}
            className={`ds-control ${className}`}
        />
    );
}
