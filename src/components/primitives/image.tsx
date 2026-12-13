import NextImage, { type ImageProps as NextImageProps } from "next/image";

import type { ImageData } from "@/lib/schema";

/**
 * Neutral shimmer used as the blur placeholder when an image has no blurDataURL.
 * Semi-transparent so it works on light and dark backgrounds.
 */
const SHIMMER = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 6"><rect width="8" height="6" fill="#94a3b8" fill-opacity=".25"/></svg>',
)}`;

type ImageProps = Omit<NextImageProps, "src" | "alt" | "width" | "height" | "placeholder"> & {
  /** Image record straight from content/data JSON. */
  image: ImageData;
  /** Disable the blur placeholder (e.g. for logos). */
  noPlaceholder?: boolean;
};

/**
 * next/image with a blur placeholder by default.
 * Always pass `sizes` for responsive layouts so the browser picks the right file.
 * For the LCP image (hero) pass `preload` (Next 16 replacement for `priority`).
 */
export function Image({ image, noPlaceholder, ...props }: ImageProps) {
  return (
    <NextImage
      src={image.src}
      alt={image.alt}
      width={image.width}
      height={image.height}
      placeholder={noPlaceholder ? "empty" : "blur"}
      blurDataURL={noPlaceholder ? undefined : (image.blurDataURL ?? SHIMMER)}
      {...props}
    />
  );
}
