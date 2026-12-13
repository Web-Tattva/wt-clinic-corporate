"use client";

import { useState } from "react";

import { Image } from "@/components/primitives/image";
import { Modal } from "@/components/primitives/modal";
import type { GalleryItem } from "@/lib/schema";

type GalleryGridProps = {
  items: GalleryItem[];
  closeLabel: string;
};

/** Responsive image grid; clicking an image opens it larger in an accessible Modal. */
export function GalleryGrid({ items, closeLabel }: GalleryGridProps) {
  const [active, setActive] = useState<number | null>(null);
  const current = active === null ? undefined : items[active];

  return (
    <>
      <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
        {items.map((item, i) => (
          <li key={`${item.src}-${i}`}>
            <figure>
              <button
                type="button"
                onClick={() => setActive(i)}
                className="block w-full cursor-zoom-in overflow-hidden rounded-xl"
                aria-label={item.alt || item.caption}
              >
                <Image
                  image={item}
                  sizes="(min-width: 1024px) 33vw, 50vw"
                  className="aspect-[4/3] h-auto w-full object-cover transition-transform duration-300 hover:scale-105"
                />
              </button>
              {item.caption ? (
                <figcaption className="mt-2 text-sm text-muted-foreground">{item.caption}</figcaption>
              ) : null}
            </figure>
          </li>
        ))}
      </ul>

      <Modal
        open={current !== undefined}
        onOpenChange={(open) => !open && setActive(null)}
        title={current?.caption ?? current?.alt ?? ""}
        hideTitle={!current?.caption}
        closeLabel={closeLabel}
        className="max-w-4xl p-3 sm:max-w-4xl"
      >
        {current ? (
          <Image image={current} sizes="(min-width: 1024px) 896px, 100vw" className="h-auto w-full rounded-lg" />
        ) : null}
      </Modal>
    </>
  );
}
