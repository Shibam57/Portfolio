export const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
export function rafThrottle(fn) {
  let frame = null;
  let args;
  const run = (...a) => {
    args = a;
    if (frame === null)
      frame = requestAnimationFrame(() => {
        frame = null;
        fn(...args);
      });
  };
  run.cancel = () => {
    if (frame !== null) cancelAnimationFrame(frame);
    frame = null;
  };
  return run;
}
export function getAdaptiveQuality(base, mode = "auto") {
  const low =
    mode === "economy" ||
    navigator.connection?.saveData ||
    (navigator.deviceMemory && navigator.deviceMemory <= 4) ||
    (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4);
  return low
    ? {
        ...base,
        dpr: 1,
        stars: Math.min(base.stars, 180),
        particles: Math.min(base.particles, 30),
        sphereSegments: Math.min(base.sphereSegments, 24),
        bloom: false,
      }
    : base;
}
export function readPreference(k, d) {
  try {
    return localStorage.getItem(k) ?? d;
  } catch {
    return d;
  }
}
export function writePreference(k, v) {
  try {
    localStorage.setItem(k, v);
  } catch {
    /* optional */
  }
}
