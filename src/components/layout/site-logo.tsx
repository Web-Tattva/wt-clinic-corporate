import Link from "next/link";

import { Image } from "@/components/primitives";
import type { Site } from "@/lib/schema";
import { cn } from "@/lib/utils";

type SiteLogoProps = {
  site: Site;
  homeLabel: string;
  className?: string;
  /** Preload the logo image. Only the header logo (above the fold) should set this. */
  preload?: boolean;
};

/** Logo image if site.json has one, otherwise the business name as text. */
export function SiteLogo({ site, homeLabel, className, preload = false }: SiteLogoProps) {
  const { logo, name } = site.business;
  return (
    <Link
      href="/"
      className={cn("inline-flex items-center gap-2 rounded-md font-heading text-lg font-bold tracking-tight", className)}
      aria-label={`${name} – ${homeLabel}`}
    >
      {logo ? (
        <Image image={logo} noPlaceholder preload={preload} className="h-9 w-auto" sizes="160px" />
      ) : (
        <span>{name}</span>
      )}
    </Link>
  );
}
