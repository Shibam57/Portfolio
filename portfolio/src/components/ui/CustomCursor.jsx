import { useRef, useEffect } from "react";
import { useSettings } from "@/context/SettingsContext";
import { rafThrottle } from "@/utils/performance";
export default function CustomCursor() {
  const ref = useRef(null);
  const { customCursorEnabled } = useSettings();
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const hide = () => {
      move.cancel();
      el.dataset.visible = "false";
    };
    const move = rafThrottle((e) => {
      if (e.pointerType !== "mouse" || document.hidden) return hide();
      el.dataset.visible = "true";
      el.dataset.interactive = String(
        !!e.target.closest?.("a,button,input,textarea,select,summary"),
      );
      el.style.setProperty("--x", e.clientX + "px");
      el.style.setProperty("--y", e.clientY + "px");
    });
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("blur", hide);
    document.addEventListener("visibilitychange", hide);
    document.documentElement.addEventListener("pointerleave", hide);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("blur", hide);
      document.removeEventListener("visibilitychange", hide);
      document.documentElement.removeEventListener("pointerleave", hide);
      move.cancel();
    };
  }, [customCursorEnabled]);
  return customCursorEnabled ? (
    <div className="custom-cursor" ref={ref} aria-hidden="true" />
  ) : null;
}
