"use client";

import { m, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

import { useMotionSettings } from "./motion-provider";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Seconds. Use small steps (0.05-0.1) to stagger items in a grid. */
  delay?: number;
  /** Starting offset in px on the Y axis. */
  y?: number;
};

/**
 * Fades content up when it scrolls into view.
 * Renders a plain <div> (no animation) in lite mode or with prefers-reduced-motion.
 * Do NOT wrap above-the-fold content (hero): it would delay Largest Contentful Paint.
 */
export function Reveal({ children, className, delay = 0, y = 16 }: RevealProps) {
  const { lite } = useMotionSettings();
  const reduce = useReducedMotion();

  if (lite || reduce) return <div className={className}>{children}</div>;

  return (
    <m.div
      className={className}
      data-reveal=""
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </m.div>
  );
}
