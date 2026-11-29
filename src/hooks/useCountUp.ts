import { useEffect, useState } from 'react';

function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** Monotonic ease-out cubic. Equals 0 at p=0 and 1 at p=1, and never exceeds 1 on [0, 1]. */
function easeOutCubic(p: number): number {
  return 1 - (1 - p) ** 3;
}

export function useCountUp(target: number, durationMs = 1200): number {
  const reduce = prefersReducedMotion();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const p = Math.min((now - start) / durationMs, 1);
      const computed = Math.round(target * easeOutCubic(p));
      if (p >= 1) {
        setValue(target);
        return;
      }
      setValue(Math.min(computed, target));
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, durationMs, reduce]);

  return reduce ? target : value;
}
