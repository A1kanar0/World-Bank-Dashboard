export default function Progress({ value, max = 100, label }) {
    return (
        <progress
            className="ds-progress"
            value={value}
            max={max > 0 ? max : 1}
            aria-label={label}
        />
    );
}
