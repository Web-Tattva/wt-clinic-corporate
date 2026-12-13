"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { SmartLink } from "@/components/primitives/smart-link";
import type { Link as LinkData } from "@/lib/schema";
import { normalizePath } from "@/lib/paths";
import { cn } from "@/lib/utils";

type NavLinksProps = {
  links: LinkData[];
  className?: string;
  linkClassName?: string;
  externalLabel?: string;
  onNavigate?: () => void;
};

/** Main navigation links with aria-current on the active page. */
export function NavLinks({ links, className, linkClassName, externalLabel, onNavigate }: NavLinksProps) {
  const pathname = normalizePath(usePathname() ?? "/");

  return (
    <ul className={className}>
      {links.map((link) => {
        const internal = link.href.startsWith("/");
        const target = normalizePath(link.href);
        const active =
          internal && (target === "/" ? pathname === "/" : pathname === target || pathname.startsWith(`${target}/`));
        const classes = cn(
          "rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground",
          active && "text-foreground",
          linkClassName,
        );
        return (
          <li key={`${link.href}-${link.label}`}>
            {internal ? (
              <Link href={link.href} className={classes} aria-current={active ? "page" : undefined} onClick={onNavigate}>
                {link.label}
              </Link>
            ) : (
              <SmartLink href={link.href} className={classes} externalLabel={externalLabel} onClick={onNavigate}>
                {link.label}
              </SmartLink>
            )}
          </li>
        );
      })}
    </ul>
  );
}
