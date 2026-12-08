import Button from "../atoms/Button";

export default function SegmentedControl({ value, options, onChange, label, disabled = false }) {
    return (
        <div
            role="group"
            aria-label={label}
            className="ds-segments"
        >
            {options.map((option) => (
                <Button
                    key={option.value}
                    variant="ghost"
                    size="sm"
                    disabled={disabled || option.disabled}
                    aria-pressed={option.value === value}
                    onClick={() => onChange(option.value)}
                >
                    {option.label}
                </Button>
            ))}
        </div>
    );
}
