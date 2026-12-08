export default function Spinner({ size = "md", label = "Завантаження", decorative = false }) {
    return (
        <span
            className="ds-spinner"
            data-size={size}
            role={decorative ? undefined : "status"}
            aria-label={decorative ? undefined : label}
            aria-hidden={decorative || undefined}
        />
    );
}
