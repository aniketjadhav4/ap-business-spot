"use client";

import { useEffect, useRef } from "react";

/**
 * Counts from 0 up to `to` the first time it scrolls into view.
 * The final number is in the server-rendered HTML, so it is correct without
 * JavaScript and for visitors who prefer reduced motion.
 */
export function CountUp({
  to,
  duration = 1200,
  className,
}: {
  to: number;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    el.textContent = "0";
    let frame = 0;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          el.textContent = String(Math.round((1 - Math.pow(1 - t, 3)) * to));
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      el.textContent = String(to);
    };
  }, [to, duration]);

  return (
    <span ref={ref} className={className} suppressHydrationWarning>
      {to}
    </span>
  );
}
