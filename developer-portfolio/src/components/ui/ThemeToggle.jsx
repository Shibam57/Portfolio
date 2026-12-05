import { Sun, Moon } from "lucide-react";
import { useSettings } from "@/context/SettingsContext";

export default function ThemeToggle() {
  const { theme, setTheme } = useSettings();
  const light = theme === "light";
  return (
    <button
      type="button"
      className="theme-toggle inline-flex shrink-0 items-center justify-center gap-1"
      aria-label={light ? "Switch to dark theme" : "Switch to light theme"}
      title={light ? "Switch to dark theme" : "Switch to light theme"}
      aria-pressed={light}
      onClick={() => setTheme(light ? "dark" : "light")}
    >
      <span className="theme-toggle-option" data-selected={light}>
        <Sun size={17} aria-hidden="true" />
      </span>
      <span className="theme-toggle-option" data-selected={!light}>
        <Moon size={16} aria-hidden="true" />
      </span>
    </button>
  );
}
