import { useCallback, useState } from "react";
import { ArrowUp } from "lucide-react";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import { useReducedMotion } from "@/hooks/useReducedMotion";
export default function BackToTop() {
  const [visible, setVisible] = useState(false);
  const reduced = useReducedMotion();
  useScrollProgress(
    useCallback(({ scrollY }) => setVisible(scrollY > 500), []),
  );
  return visible ? (
    <button
      className="back-to-top icon-btn"
      aria-label="Back to top"
      onClick={() => {
        document.getElementById("main-content")?.focus({ preventScroll: true });
        window.scrollTo({ top: 0, behavior: reduced ? "instant" : "smooth" });
      }}
    >
      <ArrowUp />
    </button>
  ) : null;
}
