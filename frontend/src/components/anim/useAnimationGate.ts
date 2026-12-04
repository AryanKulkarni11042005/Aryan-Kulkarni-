import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

/**
 * `active` is true only while the element is on screen and the user hasn't
 * asked for reduced motion. `started` latches once it has been seen, so a
 * visual can stay blank until it first scrolls into view.
 */
export function useAnimationGate<T extends Element>() {
  const ref = useRef<T>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const reduced = useReducedMotion() ?? false;
  const [started, setStarted] = useState(false);
  useEffect(() => {
    if (inView) setStarted(true);
  }, [inView]);
  return { ref, active: inView && !reduced, reduced, started };
}

/**
 * A pausable looping clock driven by requestAnimationFrame. Returns the time
 * within the current loop (ms) and how many loops have completed. Elapsed time
 * is kept while paused, so the animation resumes where it left off.
 */
export function useLoopClock(active: boolean, period: number) {
  const elapsed = useRef(0);
  const [, force] = useState(0);

  useEffect(() => {
    if (!active) return;
    let raf = 0;
    let last = performance.now();
    const frame = (now: number) => {
      elapsed.current += Math.min(now - last, 64);
      last = now;
      force((n) => (n + 1) % 1_000_000);
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [active]);

  return { t: elapsed.current % period, cycle: Math.floor(elapsed.current / period) };
}

export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
export const ease = (x: number) => 1 - Math.pow(1 - clamp01(x), 3);
