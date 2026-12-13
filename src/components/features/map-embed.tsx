"use client";

import { MapPin } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";

type MapEmbedProps = {
  src: string;
  title: string;
  loadLabel: string;
  note: string;
  directionsHref: string;
  directionsLabel: string;
  externalLabel: string;
};

/**
 * Click-to-load Google Map. Nothing is requested from Google (no cookies, no
 * ~500 KB of map JS) until the visitor clicks, which keeps Lighthouse scores high.
 */
export function MapEmbed({
  src,
  title,
  loadLabel,
  note,
  directionsHref,
  directionsLabel,
  externalLabel,
}: MapEmbedProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border bg-muted sm:aspect-video">
      {loaded ? (
        <iframe
          src={src}
          title={title}
          className="absolute inset-0 size-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-6 text-center">
          <span className="flex size-14 items-center justify-center rounded-full bg-background text-primary shadow-sm">
            <MapPin className="size-7" aria-hidden="true" />
          </span>
          <div className="flex flex-wrap justify-center gap-2">
            <Button className="h-11" onClick={() => setLoaded(true)}>
              {loadLabel}
            </Button>
            <Button asChild variant="outline" className="h-11">
              <a href={directionsHref} target="_blank" rel="noopener noreferrer">
                {directionsLabel}
                <span className="sr-only"> {externalLabel}</span>
              </a>
            </Button>
          </div>
          <p className="max-w-sm text-xs text-muted-foreground">{note}</p>
        </div>
      )}
    </div>
  );
}
