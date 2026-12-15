import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
};

/**
 * Fades content up as it scrolls into view. CSS only (scroll-driven animation in
 * src/app/globals.css): no JavaScript, no animation library, nothing on the main thread.
 * Turned off by site.json features.lite (html[data-lite]) and by prefers-reduced-motion.
 * Do NOT wrap above-the-fold content (hero): it would delay Largest Contentful Paint.
 */
export function Reveal({ children, className }: RevealProps) {
  return (
    <div className={className} data-reveal="">
      {children}
    </div>
  );
}
