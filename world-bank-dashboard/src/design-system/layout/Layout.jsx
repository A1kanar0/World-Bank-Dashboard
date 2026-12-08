export function Page({ children, className = "", columns }) {
    return (
        <main
            className={`ds-page ${columns ? "ds-grid" : ""} ${className}`}
            data-columns={columns}
        >
            {children}
        </main>
    );
}
export function Grid({ columns = 2, className = "", ...props }) {
    return (
        <div
            {...props}
            className={`ds-grid ${className}`}
            data-columns={columns}
        />
    );
}
export function Row({
    as: Component = "div",
    justify,
    align,
    wrap,
    gap,
    className = "",
    ...props
}) {
    return (
        <Component
            {...props}
            className={`ds-row ${className}`}
            data-justify={justify}
            data-align={align}
            data-wrap={wrap}
            data-gap={gap}
        />
    );
}
export function Stack({ as: Component = "div", className = "", ...props }) {
    return (
        <Component
            {...props}
            className={`ds-stack ${className}`}
        />
    );
}
export function Shell({ theme = "light", ...props }) {
    return (
        <div
            {...props}
            data-theme={theme}
            className="ds-shell"
        />
    );
}
export function Header(props) {
    return (
        <header
            {...props}
            className="ds-page ds-header"
        />
    );
}
