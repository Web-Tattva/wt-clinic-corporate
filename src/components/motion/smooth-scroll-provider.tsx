"use client";

import { useEffect } from "react";

/**
 * Optional Lenis smooth scrolling.
 * Enabled only when site.json features.smoothScroll is true and features.lite is false,
 * and never for users who prefer reduced motion. Lenis is loaded lazily after
 * hydration, so it costs nothing when disabled.
 */
export function SmoothScrollProvider({ enabled }: { enabled: boolean }) {
  useEffect(() => {
    if (!enabled) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let destroyed = false;
    let lenis: { destroy: () => void } | undefined;

    void import("lenis").then(({ default: Lenis }) => {
      if (destroyed) return;
      lenis = new Lenis({ autoRaf: true, anchors: true });
    });

    return () => {
      destroyed = true;
      lenis?.destroy();
    };
  }, [enabled]);

  return null;
}
