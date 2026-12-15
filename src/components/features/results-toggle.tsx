"use client";

import { EyeOff } from "lucide-react";
import { useState, type ReactNode } from "react";

type ResultsToggleProps = {
  /** "toggle": hidden behind a notice until the visitor asks; "shown": always visible. */
  mode: "toggle" | "shown";
  labels: { show: string; hide: string; hiddenTitle: string; hiddenMessage: string; disclaimer: string };
  /** The results grid (server-rendered). Not mounted, so its images do not load, until shown. */
  children: ReactNode;
};

/**
 * Medical-compliance wrapper for before/after photos. Medical advertising rules (e.g. the
 * NMC code in India) restrict before/after images, so clinics default to "toggle": the
 * photos stay out of the page until the visitor chooses to see them, always with the
 * "results vary" disclaimer. Salons, garages and detailing studios use "shown".
 */
export function ResultsToggle({ mode, labels, children }: ResultsToggleProps) {
  const [open, setOpen] = useState(mode === "shown");
  return (
    <div className="grid gap-5">
      {open ? (
        <>
          {children}
          <p className="text-sm text-muted-foreground">{labels.disclaimer}</p>
          {mode === "toggle" ? (
            <button type="button" onClick={() => setOpen(false)} className="h-10 justify-self-start rounded-md border px-4 text-sm font-medium hover:bg-accent">
              {labels.hide}
            </button>
          ) : null}
        </>
      ) : (
        <div className="flex flex-col items-start gap-3 rounded-2xl border border-dashed bg-background p-6 sm:flex-row sm:items-center sm:gap-5">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-accent text-primary">
            <EyeOff className="size-5" aria-hidden="true" />
          </span>
          <div className="flex-1">
            <p className="font-semibold">{labels.hiddenTitle}</p>
            <p className="text-sm text-muted-foreground">{labels.hiddenMessage}</p>
          </div>
          <button type="button" onClick={() => setOpen(true)} aria-expanded={open} className="h-11 rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground hover:bg-primary/90">
            {labels.show}
          </button>
        </div>
      )}
    </div>
  );
}
