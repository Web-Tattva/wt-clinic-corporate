"use client";

import NextImage from "next/image";
import { useState } from "react";

type YouTubeLiteProps = {
  videoId: string;
  title: string;
  playLabel: string;
};

/**
 * Lite YouTube embed: shows the thumbnail first and loads the real player
 * (youtube-nocookie.com, ~1 MB) only after a click.
 */
export function YouTubeLite({ videoId, title, playLabel }: YouTubeLiteProps) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-black shadow-lg">
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
          title={title}
          className="absolute inset-0 size-full border-0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="group absolute inset-0 size-full cursor-pointer"
          aria-label={`${playLabel}: ${title}`}
        >
          <NextImage
            src={`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`}
            alt=""
            fill
            unoptimized
            sizes="(min-width: 1024px) 896px, 100vw"
            className="object-cover opacity-90 transition-opacity group-hover:opacity-100"
          />
          <span className="absolute top-1/2 left-1/2 flex h-12 w-[4.25rem] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl bg-[#ff0033] shadow-lg transition-transform group-hover:scale-110">
            <svg viewBox="0 0 24 24" className="ml-0.5 size-6 fill-white" aria-hidden="true">
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
        </button>
      )}
    </div>
  );
}
