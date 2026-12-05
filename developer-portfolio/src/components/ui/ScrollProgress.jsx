import { useRef, useCallback } from "react";
import { useScrollProgress } from "@/hooks/useScrollProgress";
export default function ScrollProgress() {
  const ref = useRef(null);
  useScrollProgress(
    useCallback(({ progress }) => {
      if (ref.current) ref.current.style.transform = `scaleX(${progress})`;
    }, []),
  );
  return (
    <div className="scroll-progress" aria-hidden="true">
      <span ref={ref} />
    </div>
  );
}
