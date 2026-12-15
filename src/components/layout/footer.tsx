import { BrandIcon, Container, Icon, SmartLink } from "@/components/primitives";
import type { LegalPage, Site } from "@/lib/schema";
import { copyrightText, formatAddress, mailtoHref, telHref } from "@/lib/site-utils";

import { SiteLogo } from "./site-logo";

type FooterProps = {
  site: Site;
  legalPages: Pick<LegalPage, "slug" | "title">[];
};

const linkClass = "text-sm text-band-muted transition-colors hover:text-band-foreground";

export function Footer({ site, legalPages }: FooterProps) {
  const { ui, footer, contact, social, compliance } = site;

  return (
    <footer className="bg-band text-band-foreground">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_repeat(4,1fr)] lg:gap-8">
        <div className="flex flex-col gap-4">
          <SiteLogo site={site} homeLabel={ui.home} />
          <p className="text-sm text-band-muted">{footer.about}</p>
          {social.length > 0 ? (
            <div>
              <p className="sr-only">{ui.footer.followUs}</p>
              <ul className="flex flex-wrap gap-2">
                {social.map((item) => (
                  <li key={item.url}>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex size-10 items-center justify-center rounded-full border border-band-foreground/20 text-band-muted transition-colors hover:text-band-foreground"
                      aria-label={`${item.label} ${ui.externalLinkSuffix}`}
                    >
                      <BrandIcon name={item.platform} className="size-4" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>

        {footer.columns.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <h2 className="mb-4 text-sm font-semibold">{column.title}</h2>
            <ul className="grid gap-2">
              {column.links.map((link) => (
                <li key={`${link.href}-${link.label}`}>
                  <SmartLink href={link.href} className={linkClass} externalLabel={ui.externalLinkSuffix}>
                    {link.label}
                  </SmartLink>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div>
          <h2 className="mb-4 text-sm font-semibold">{ui.footer.contact}</h2>
          <ul className="grid gap-3 text-sm">
            <li>
              <a href={telHref(contact.phone)} className={`${linkClass} inline-flex gap-2`}>
                <Icon name="phone" className="size-4 translate-y-0.5" />
                {contact.phone}
              </a>
            </li>
            <li>
              <a href={mailtoHref(contact.email)} className={`${linkClass} inline-flex gap-2 break-all`}>
                <Icon name="mail" className="size-4 translate-y-0.5" />
                {contact.email}
              </a>
            </li>
            <li className="inline-flex gap-2 text-band-muted">
              <Icon name="map-pin" className="size-4 translate-y-0.5" />
              <address className="not-italic">{formatAddress(site)}</address>
            </li>
          </ul>
        </div>

        {legalPages.length > 0 ? (
          <nav aria-label={ui.footer.legal}>
            <h2 className="mb-4 text-sm font-semibold">{ui.footer.legal}</h2>
            <ul className="grid gap-2">
              {legalPages.map((page) => (
                <li key={page.slug}>
                  <SmartLink href={`/legal/${page.slug}`} className={linkClass}>
                    {page.title}
                  </SmartLink>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
      </Container>

      <div className="border-t border-band-foreground/15">
        <Container className="flex flex-col gap-2 py-6 text-xs text-band-muted sm:flex-row sm:items-center sm:justify-between">
          <p>{copyrightText(site)}</p>
          <div className="flex flex-wrap gap-x-6 gap-y-1">
            {compliance.medicalNotice ? <p>{compliance.medicalNotice}</p> : null}
            {compliance.gstin ? <p>{ui.footer.gstin}: {compliance.gstin}</p> : null}
          </div>
        </Container>
      </div>
    </footer>
  );
}
