import { GalleryGrid } from "@/components/features/gallery-grid";
import { Section, SectionHeading } from "@/components/primitives";
import type { GalleryPhoto, SectionCopy } from "@/lib/schema";

import type { SectionBaseProps, ViewAllLink } from "./types";
import { ViewAll } from "./view-all";

type GallerySectionProps = SectionBaseProps & {
  /** Omit copy on the gallery page (the page header is the heading). */
  copy?: SectionCopy;
  photos: GalleryPhoto[];
  categories?: { id: string; label: string }[];
  labels: { all: string; filterLabel: string; close: string; enlarge: string };
  viewAll?: ViewAllLink;
};

export function GallerySection({ copy, photos, categories, labels, viewAll, tone, id }: GallerySectionProps) {
  if (photos.length === 0) return null;
  return (
    <Section tone={tone} aria-labelledby={copy ? id : undefined}>
      {copy ? <SectionHeading id={id} {...copy} /> : null}
      <GalleryGrid photos={photos} categories={categories} labels={labels} />
      <ViewAll link={viewAll} />
    </Section>
  );
}
