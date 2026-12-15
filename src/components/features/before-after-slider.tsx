"use client";

import { ChevronsLeftRight } from "lucide-react";
import { useState } from "react";

import { Image } from "@/components/primitives/image";
import type { ImageData } from "@/lib/schema";

type BeforeAfterSliderProps = {
  before: ImageData;
  after: ImageData;
  labels: { label: string; before: string; after: string };
  sizes?: string;
  /** Start position in percent (0 = all "after", 100 = all "before"). */
  initial?: number;
};

/**
 * Before/after comparison. A native range input drives a CSS clip-path, so it works with
 * mouse, touch and keyboard (arrow keys, Home/End) and is announced by screen readers.
 * No animation library; the only motion is a CSS transition on keyboard steps.
 */
export function BeforeAfterSlider({ before, after, labels, sizes = "(min-width: 1024px) 50vw, 100vw", initial = 50 }: BeforeAfterSliderProps) {
  const [pos, setPos] = useState(initial);

  return (
    <div className="group relative isolate aspect-[4/3] w-full touch-pan-y overflow-hidden rounded-xl border bg-muted select-none">
      <Image image={after} sizes={sizes} className="absolute inset-0 size-full object-cover" />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Image image={before} sizes={sizes} className="absolute inset-0 size-full object-cover" />
      </div>

      <span className="pointer-events-none absolute top-3 left-3 rounded-full bg-foreground/80 px-2.5 py-1 text-xs font-semibold text-background">
        {labels.before}
      </span>
      <span className="pointer-events-none absolute top-3 right-3 rounded-full bg-primary px-2.5 py-1 text-xs font-semibold text-primary-foreground">
        {labels.after}
      </span>

      <div className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-background shadow-[0_0_0_1px_rgb(0_0_0/0.15)]" style={{ left: `${pos}%` }}>
        <span className="absolute top-1/2 left-1/2 flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border bg-background text-primary shadow-md transition-transform group-has-[:focus-visible]:ring-2 group-has-[:focus-visible]:ring-ring group-active:scale-95">
          <ChevronsLeftRight className="size-5" aria-hidden="true" />
        </span>
      </div>

      <input
        type="range"
        min={0}
        max={100}
        step={1}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label={labels.label}
        aria-valuetext={`${labels.before} ${pos}%, ${labels.after} ${100 - pos}%`}
        className="absolute inset-0 size-full cursor-ew-resize opacity-0"
      />
    </div>
  );
}
