import NextLink from "next/link";
import type { ComponentProps } from "react";

export function isExternalHref(href: string): boolean {
  return /^https?:\/\//.test(href);
}

type SmartLinkProps = Omit<ComponentProps<"a">, "href"> & {
  href: string;
  /** Screen-reader suffix for links that open a new tab, e.g. ui.externalLinkSuffix. */
  externalLabel?: string;
  /** next/link prefetch. Pass false for above-the-fold links to heavy pages (keeps TBT low). */
  prefetch?: boolean;
};

/**
 * One link component for every href in content JSON:
 * - "/path" -> next/link (client navigation + prefetch)
 * - "https://..." -> new tab with rel="noopener noreferrer"
 * - "#id", "tel:", "mailto:" -> plain <a>
 */
export function SmartLink({ href, externalLabel, prefetch, children, ...props }: SmartLinkProps) {
  if (href.startsWith("/")) {
    return (
      <NextLink href={href} prefetch={prefetch} {...props}>
        {children}
      </NextLink>
    );
  }
  if (isExternalHref(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
        {children}
        {externalLabel ? <span className="sr-only"> {externalLabel}</span> : null}
      </a>
    );
  }
  return (
    <a href={href} {...props}>
      {children}
    </a>
  );
}
