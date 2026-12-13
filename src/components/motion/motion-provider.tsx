"use client";

import { LazyMotion, MotionConfig } from "motion/react";
import { createContext, useContext, type ReactNode } from "react";

const loadFeatures = () => import("./motion-features").then((mod) => mod.default);

type MotionSettings = {
  /** site.json features.lite: disables reveal animations and smooth scroll. */
  lite: boolean;
};

const MotionSettingsContext = createContext<MotionSettings>({ lite: false });

export function useMotionSettings(): MotionSettings {
  return useContext(MotionSettingsContext);
}

/**
 * Wraps the app once (root layout).
 * - reducedMotion="user": every motion animation respects prefers-reduced-motion.
 * - LazyMotion + `m` components: animation features load in a separate chunk after
 *   hydration, keeping the initial bundle small. Use `m.div`, never `motion.div`.
 */
export function MotionProvider({ lite, children }: MotionSettings & { children: ReactNode }) {
  return (
    <MotionSettingsContext.Provider value={{ lite }}>
      <LazyMotion features={loadFeatures} strict>
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </LazyMotion>
    </MotionSettingsContext.Provider>
  );
}
