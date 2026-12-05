import { useSettings } from "@/context/SettingsContext";
import { useMediaQuery } from "./useMediaQuery";
export function useReducedMotion() {
  const s = useSettings();
  const system = useMediaQuery("(prefers-reduced-motion: reduce)");
  return s?.reducedMotion ?? system;
}
export default useReducedMotion;
