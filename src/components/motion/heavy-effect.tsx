"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, type ReactNode } from "react";

import { useMotionSettings } from "./motion-provider";

/**
 * Gate for heavy effects (background video, 3D, scroll scrub...).
 *
 * The poster (a static image or plain markup) is server-rendered and always shown first.
 * The effect's code is only downloaded and mounted when ALL of these hold:
 * - site.json features.lite is false,
 * - the visitor does not prefer reduced motion,
 * - the visitor has not turned on data saver (navigator.connection.saveData),
 * - the poster has scrolled near the viewport.
 * Otherwise the poster stays: that is the fallback.
 *
 * Effects are registered below with next/dynamic so each lives in its own chunk.
 * Add a new effect: create it in ./effects/, add it to EFFECTS, render
 * <HeavyEffect effect="name" props={...} poster={...} />.
 */
const EFFECTS = {
  video: dynamic(() => import("./effects/ambient-video").then((m) => m.AmbientVideo), { ssr: false }),
};

type EffectProps = {
  video: { src: string; poster: string; label?: string };
};

type HeavyEffectProps<K extends keyof typeof EFFECTS> = {
  effect: K;
  props: EffectProps[K];
  poster: ReactNode;
  className?: string;
};

export function HeavyEffect<K extends keyof typeof EFFECTS>({ effect, props, poster, className }: HeavyEffectProps<K>) {
  const { lite } = useMotionSettings();
  const ref = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (lite) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (connection?.saveData) return;
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setEnabled(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [lite]);

  const Effect = EFFECTS[effect] as React.ComponentType<EffectProps[K]>;
  return (
    <div ref={ref} className={className} style={{ position: "relative" }}>
      {poster}
      {enabled ? <Effect {...props} /> : null}
    </div>
  );
}
