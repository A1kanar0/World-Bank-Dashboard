export default function NavItem({ active = false, children }) {
    return <span className={`ds-nav-item ${active ? "ds-nav-active" : ""}`}>{children}</span>;
}
