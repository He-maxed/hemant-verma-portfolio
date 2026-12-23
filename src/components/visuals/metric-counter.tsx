"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";

export function MetricCounter({ value, suffix = "", duration = 1.4 }: { value: number; suffix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-20px" });
  const reduce = useReducedMotion();
  // Render the real value by default so SSR / no-JS / hydration never shows a misleading 0.
  const [n, setN] = useState(value);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (!inView || started) return;
    if (reduce) {
      setN(value);
      setStarted(true);
      return;
    }
    setStarted(true);
    setN(0);
    let start: number | null = null;
    let raf = 0;
    const step = (t: number) => {
      if (start === null) start = t;
      const p = Math.min((t - start) / (duration * 1000), 1);
      const ease = 1 - Math.pow(1 - p, 3);
      setN(Math.round(ease * value));
      if (p < 1) raf = requestAnimationFrame(step);
      else setN(value);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, duration, reduce, started]);

  return <span ref={ref}>{n.toLocaleString()}{suffix}</span>;
}
