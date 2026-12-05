import { useRef } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import GlassCard from "./GlassCard";
export default function TiltCard({
  children,
  className = "",
  cardClassName = "",
  maxTilt = 7,
}) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const fine = useMediaQuery("(hover: hover) and (pointer: fine)");
  const move = (e) => {
    if (reduced || !fine || e.pointerType !== "mouse" || !ref.current) return;
    const b = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - b.left) / b.width;
    const y = (e.clientY - b.top) / b.height;
    ref.current.style.setProperty("--spot-x", `${x * 100}%`);
    ref.current.style.setProperty("--spot-y", `${y * 100}%`);
    ref.current.style.transform = `perspective(950px) rotateX(${(0.5 - y) * 2 * maxTilt}deg) rotateY(${(x - 0.5) * 2 * maxTilt}deg)`;
  };
  return (
    <div
      className={"tilt-wrap " + className}
      onPointerMove={move}
      onPointerLeave={() => {
        if (ref.current) {
          ref.current.style.transform = "";
          ref.current.style.removeProperty("--spot-x");
          ref.current.style.removeProperty("--spot-y");
        }
      }}
    >
      <div className="tilt-inner neon-tilt" ref={ref}>
        <GlassCard className={cardClassName}>{children}</GlassCard>
      </div>
    </div>
  );
}
