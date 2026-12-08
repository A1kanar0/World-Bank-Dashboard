import { usePreferencesStore, selectIsDark } from "../store";
import { Button } from "../design-system";
export default function ThemeToggle() { const isDark = usePreferencesStore(selectIsDark); const toggleTheme = usePreferencesStore(state => state.toggleTheme); return <Button aria-pressed={isDark} onClick={toggleTheme}>{isDark ? "🌙 Dark Mode" : "☀️ Light Mode"}</Button>; }
