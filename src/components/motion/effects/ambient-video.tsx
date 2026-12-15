"use client";

/**
 * Muted, looping background video drawn over its poster. Loaded only through
 * <HeavyEffect effect="video">, never directly. Use short (under 2 MB) MP4/WebM files.
 */
export function AmbientVideo({ src, poster, label }: { src: string; poster: string; label?: string }) {
  return (
    <video
      className="absolute inset-0 size-full object-cover"
      src={src}
      poster={poster}
      autoPlay
      muted
      loop
      playsInline
      preload="none"
      aria-label={label}
      aria-hidden={label ? undefined : true}
    />
  );
}
