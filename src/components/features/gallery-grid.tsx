"use client";

import { useState } from "react";

import { Image } from "@/components/primitives/image";
import { Modal } from "@/components/primitives/modal";
import type { GalleryPhoto } from "@/lib/schema";
import { cn } from "@/lib/utils";

type GalleryGridProps = {
  photos: GalleryPhoto[];
  /** Filter chips. Omit (or pass one) to hide the filter. */
  categories?: { id: string; label: string }[];
  labels: { all: string; filterLabel: string; close: string; enlarge: string };
};

/** Photo grid with optional category chips; a photo opens larger in an accessible Modal. */
export function GalleryGrid({ photos, categories = [], labels }: GalleryGridProps) {
  const [filter, setFilter] = useState("all");
  const [active, setActive] = useState<GalleryPhoto | null>(null);
  const used = categories.filter((c) => photos.some((p) => p.category === c.id));
  const shown = filter === "all" ? photos : photos.filter((p) => p.category === filter);

  return (
    <>
      {used.length > 1 ? (
        <div role="group" aria-label={labels.filterLabel} className="mb-6 flex flex-wrap gap-2">
          {[{ id: "all", label: labels.all }, ...used].map((c) => (
            <button
              key={c.id}
              type="button"
              aria-pressed={filter === c.id}
              onClick={() => setFilter(c.id)}
              className={cn(
                "h-10 rounded-full border px-4 text-sm font-medium transition-colors",
                filter === c.id ? "border-primary bg-primary text-primary-foreground" : "bg-background hover:bg-accent",
              )}
            >
              {c.label}
            </button>
          ))}
        </div>
      ) : null}

      <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
        {shown.map((photo) => (
          <li key={photo.image.src}>
            <figure>
              <button
                type="button"
                onClick={() => setActive(photo)}
                className="block w-full cursor-zoom-in overflow-hidden rounded-xl"
                aria-label={`${labels.enlarge}: ${photo.image.alt || photo.caption || ""}`}
              >
                <Image
                  image={photo.image}
                  sizes="(min-width: 1024px) 33vw, 50vw"
                  className="aspect-[4/3] h-auto w-full object-cover transition-transform duration-300 hover:scale-105"
                />
              </button>
              {photo.caption ? <figcaption className="mt-2 text-sm text-muted-foreground">{photo.caption}</figcaption> : null}
            </figure>
          </li>
        ))}
      </ul>

      <Modal
        open={active !== null}
        onOpenChange={(open) => !open && setActive(null)}
        title={active?.caption ?? active?.image.alt ?? ""}
        hideTitle={!active?.caption}
        closeLabel={labels.close}
        className="max-w-4xl p-3 sm:max-w-4xl"
      >
        {active ? <Image image={active.image} sizes="(min-width: 1024px) 896px, 100vw" className="h-auto w-full rounded-lg" /> : null}
      </Modal>
    </>
  );
}
