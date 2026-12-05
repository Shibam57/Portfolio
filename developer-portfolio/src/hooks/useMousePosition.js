import { useEffect, useRef } from "react";
export function useMousePosition(enabled = true) {
  const mouse = useRef({ x: 0, y: 0 });
  useEffect(() => {
    if (!enabled) return;
    const move = (e) => {
      if (e.pointerType === "mouse")
        mouse.current = {
          x: (2 * e.clientX) / window.innerWidth - 1,
          y: 1 - (2 * e.clientY) / window.innerHeight,
        };
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      mouse.current = { x: 0, y: 0 };
    };
  }, [enabled]);
  return mouse;
}
