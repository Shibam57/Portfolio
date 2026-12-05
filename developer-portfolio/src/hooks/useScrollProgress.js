import { useEffect } from "react";
import { rafThrottle, clamp } from "@/utils/performance";
export function useScrollProgress(onChange) {
  useEffect(() => {
    const update = rafThrottle(() => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      onChange({ scrollY: y, progress: max > 0 ? clamp(y / max, 0, 1) : 0 });
    });
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    const ro = new ResizeObserver(update);
    ro.observe(document.body);
    update();
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      ro.disconnect();
      update.cancel();
    };
  }, [onChange]);
}
export default useScrollProgress;
