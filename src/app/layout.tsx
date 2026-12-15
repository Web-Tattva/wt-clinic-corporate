import type { Metadata } from "next";

import "./globals.css";

import { CookieNotice } from "@/components/features/cookie-notice";
import { DemoBadge } from "@/components/features/demo-badge";
import { JsonLd } from "@/components/features/json-ld";
import { StickyBookBar } from "@/components/features/sticky-book-bar";
import { WhatsAppButton } from "@/components/features/whatsapp-button";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { MotionProvider } from "@/components/motion/motion-provider";
import { SmoothScrollProvider } from "@/components/motion/smooth-scroll-provider";
import { ThemeScript } from "@/components/theme/theme-script";
import { getLegalPages, getSite } from "@/lib/data";
import { localBusinessJsonLd, websiteJsonLd } from "@/lib/seo/json-ld";
import { rootMetadata } from "@/lib/seo/metadata";
import { OG_IMAGE_PATH } from "@/lib/seo/og";
import { telHref, whatsappHref } from "@/lib/site-utils";
import { cn } from "@/lib/utils";
import { fontVariables } from "@/theme/fonts";
import { tokensToCss } from "@/theme/tokens";

export async function generateMetadata(): Promise<Metadata> {
  return rootMetadata(await getSite());
}

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const [site, legalPages] = await Promise.all([getSite(), getLegalPages()]);
  const { ui, features } = site;
  const callBar = features.stickyBook;
  const privacyPage = legalPages.find((page) => page.key === "privacy");
  const waHref = whatsappHref(site);

  return (
    // suppressHydrationWarning: ThemeScript may change <html> before React hydrates.
    // data-lite: CSS turns reveal animations off (see globals.css); HeavyEffect reads the same flag.
    <html
      lang={site.locale}
      className={fontVariables}
      data-lite={features.lite ? "" : undefined}
      suppressHydrationWarning
    >
      <head>
        <ThemeScript site={site} />
        <style dangerouslySetInnerHTML={{ __html: tokensToCss(site.theme.colorPreset) }} />
        <noscript>
          <style>{"[data-reveal]{opacity:1!important;transform:none!important}"}</style>
        </noscript>
      </head>
      <body
        className={cn(
          "flex min-h-dvh flex-col",
          callBar && "pb-[calc(4rem+env(safe-area-inset-bottom))] md:pb-0",
        )}
      >
        <a
          href="#main"
          className="sr-only z-50 rounded-md bg-background px-4 py-2 font-medium shadow-lg focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          {ui.skipToContent}
        </a>

        <MotionProvider lite={features.lite}>
          <Header site={site} />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer site={site} legalPages={legalPages} />
        </MotionProvider>

        {features.whatsappButton ? (
          <WhatsAppButton href={waHref} label={ui.whatsappAria} hideOnMobile={callBar} />
        ) : null}
        {callBar ? (
          <StickyBookBar
            bookLabel={site.nav.cta.label}
            callLabel={ui.callNow}
            telHref={telHref(site.contact.phone)}
            whatsappHref={waHref}
            whatsappLabel={ui.whatsappAria}
          />
        ) : null}
        {site.demoBadge.enabled ? (
          <DemoBadge
            label={site.demoBadge.label}
            href={site.demoBadge.href}
            externalLabel={ui.externalLinkSuffix}
            aboveCallBar={callBar}
          />
        ) : null}
        {site.compliance.cookieNotice ? (
          <CookieNotice
            message={ui.cookie.message}
            acceptLabel={ui.cookie.accept}
            declineLabel={ui.cookie.decline}
            policyLabel={ui.cookie.policyLink}
            policyHref={privacyPage ? `/legal/${privacyPage.slug}` : null}
            aboveCallBar={callBar}
          />
        ) : null}
        <SmoothScrollProvider enabled={features.smoothScroll && !features.lite} />
        <JsonLd
          data={[
            localBusinessJsonLd(site, new URL(OG_IMAGE_PATH, `${site.url}/`).toString()),
            websiteJsonLd(site),
          ]}
        />
      </body>
    </html>
  );
}
