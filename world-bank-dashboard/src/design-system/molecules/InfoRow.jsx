import Text from "../atoms/Text";
export default function InfoRow({ label, value }) {
    return (
        <div className="ds-info">
            <Text
                as="dt"
                size="xs"
                tone="muted"
            >
                {label}
            </Text>
            <Text
                as="dd"
                size="xs"
                weight="semibold"
            >
                {value ?? "—"}
            </Text>
        </div>
    );
}
