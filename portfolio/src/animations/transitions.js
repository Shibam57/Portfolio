export const transitions = {
  fast: { duration: 0.18 },
  normal: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
  slow: { duration: 0.55 },
  spring: { type: "spring", stiffness: 180, damping: 24 },
  reduced: { duration: 0 },
};
