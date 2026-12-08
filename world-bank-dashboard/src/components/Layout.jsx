import { Link, NavLink, Outlet } from "react-router";
import ThemeToggle from "./ThemeToggle";
import { usePreferencesStore, selectIsDark } from "../store";
import { Shell, Header, Row, Text, Badge, NavItem } from "../design-system";
export default function Layout() {
    const isDark = usePreferencesStore(selectIsDark);
    return <Shell theme={isDark ? "dark" : "light"}><Header><div><Row as={Link} to="/"><Text tone="primary" size="xl" weight="extra" className="ds-brand">Dashboard</Text><Badge variant="primary" size="sm">World Bank API</Badge></Row><Text as="h1" size="xl" weight="bold" className="ds-mt-1">Світова Економіка</Text></div><Row gap="3"><nav><NavLink to="/" end>{({isActive}) => <NavItem active={isActive}>Дашборд</NavItem>}</NavLink></nav><ThemeToggle /></Row></Header><Outlet /></Shell>;
}
