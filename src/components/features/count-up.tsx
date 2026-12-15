"use client";

import { useEffect, useRef, useState } from "react";

import { useMotionSettings } from "@/components/motion/motion-provider";

type CountUpProps = {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  /** BCP 47 locale for digit grouping, e.g. en-IN (1,20,000). */
  locale: string;
  /** Animation length in ms. */
  duration?: number;
  className?: string;
};

/**
 * Number that counts up from 0 when it scrolls into view ("Corporate Trust" stat counters).
 *
 * - Server HTML and first client render show the FINAL value, so no-JS visitors, crawlers and
 *   screenshots see the real number and hydration matches.
 * - After hydration, if the number is still below the fold, it is reset to 0 and counts up once
 *   when it enters the viewport (requestAnimationFrame, ease-out, ~1.6 s).
 * - Off (final value only) under features.lite and prefers-reduced-motion.
 * - Screen readers always get the final value (sr-only text); the moving digits are aria-hidden.
 * - tabular-nums keeps every digit the same width, so counting causes no layout shift.
 */
export function CountUp({ value, decimals = 0, prefix = "", suffix = "", locale, duration = 1600, className }: CountUpProps) {
  const { lite } = useMotionSettings();
  const ref = useRef<HTMLSpanElement>(null);
  const [current, setCurrent] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el || lite || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) return; // already visible: leave the final value

    let frame = 0;
    const reset = requestAnimationFrame(() => setCurrent(0));
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          setCurrent(value * eased);
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => {
      cancelAnimationFrame(reset);
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [lite, value, duration]);

  const format = (n: number) =>
    `${prefix}${n.toLocaleString(locale, { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}${suffix}`;

  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{format(value)}</span>
      <span aria-hidden="true" className="tabular-nums">
        {format(current)}
      </span>
    </span>
  );
}
