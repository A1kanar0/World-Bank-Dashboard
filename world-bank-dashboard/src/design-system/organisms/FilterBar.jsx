import Card from "../molecules/Card";
export default function FilterBar({ children, className = "" }) {
    return (
        <Card
            padding="sm"
            className={className}
        >
            <div className="ds-filterbar">{children}</div>
        </Card>
    );
}
