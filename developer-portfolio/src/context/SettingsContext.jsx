import {
  createContext,
  useContext,
  useLayoutEffect,
  useEffect,
  useState,
} from "react";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { siteConfig } from "@/config/site.config";
import { readPreference, writePreference } from "@/utils/performance";
export const SettingsContext = createContext(null);
export function SettingsProvider({ children }) {
  const systemReducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const fine = useMediaQuery("(hover: hover) and (pointer: fine)");
  const [manualReducedMotion, setManualReducedMotion] = useState(
    () => readPreference("portfolio-motion", "false") === "true",
  );
  const [graphicsMode, setGraphicsMode] = useState(() =>
    readPreference("portfolio-graphics", "auto") === "economy"
      ? "economy"
      : "auto",
  );
  const [cursorPreference, setCursorPreference] = useState(
    () => readPreference("portfolio-cursor", "true") === "true",
  );
  const [theme, setTheme] = useState(() =>
    readPreference("portfolio-theme", "dark") === "light" ? "light" : "dark",
  );
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", theme === "light" ? "#E9E8F8" : "#050816");
    writePreference("portfolio-theme", theme);
  }, [theme]);
  const reducedMotion =
    systemReducedMotion ||
    manualReducedMotion ||
    !siteConfig.features.enableAnimations;
  useEffect(() => {
    document.documentElement.dataset.motion = reducedMotion
      ? "reduced"
      : "full";
    writePreference("portfolio-motion", String(manualReducedMotion));
    writePreference("portfolio-graphics", graphicsMode);
    writePreference("portfolio-cursor", String(cursorPreference));
  }, [reducedMotion, manualReducedMotion, graphicsMode, cursorPreference]);
  return (
    <SettingsContext.Provider
      value={{
        theme,
        setTheme,
        reducedMotion,
        systemReducedMotion,
        manualReducedMotion,
        setManualReducedMotion,
        graphicsMode,
        setGraphicsMode,
        cursorPreference,
        setCursorPreference,
        customCursorEnabled:
          !reducedMotion &&
          fine &&
          cursorPreference &&
          siteConfig.features.enableCustomCursor,
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
}
export const useSettings = () => useContext(SettingsContext);
export default SettingsProvider;
