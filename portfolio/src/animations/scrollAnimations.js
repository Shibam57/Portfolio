import { transitions } from "./transitions";
export function getScrollReveal(enabled = true, delay = 0) {
  return enabled
    ? {
        initial: { opacity: 0.85, y: 18 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: "some" },
        transition: { ...transitions.normal, delay: Math.min(delay, 0.18) },
      }
    : { initial: false, animate: { opacity: 1, y: 0 } };
}
export function getTimelineAnimation(enabled = true) {
  return enabled
    ? {
        initial: { scaleY: 0 },
        whileInView: { scaleY: 1 },
        viewport: { once: true },
        transition: { duration: 0.7 },
      }
    : { initial: false, animate: { scaleY: 1 } };
}
