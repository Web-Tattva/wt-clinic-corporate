import { EmergencyBar } from "@/components/features/emergency-bar";
import { Button, Container, SmartLink } from "@/components/primitives";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import type { Site } from "@/lib/schema";
import { telHref } from "@/lib/site-utils";

import { MobileMenu } from "./mobile-menu";
import { NavLinks } from "./nav-links";
import { SiteLogo } from "./site-logo";

export function Header({ site }: { site: Site }) {
  const { ui, nav, emergency, contact } = site;
  const tel = telHref(contact.phone);

  return (
    <>
      {site.features.emergencyBar ? (
        <EmergencyBar
          label={emergency.label}
          message={emergency.message}
          callLabel={emergency.callLabel}
          phone={contact.phone}
          telHref={tel}
        />
      ) : null}
      <header className="sticky top-0 z-40 border-b bg-background/95 shadow-sm">
        <Container className="flex h-header items-center justify-between gap-4">
          <SiteLogo site={site} homeLabel={ui.home} preload />

          <nav aria-label={ui.menuTitle} className="hidden lg:block">
            <NavLinks links={nav.main} className="flex items-center gap-1" externalLabel={ui.externalLinkSuffix} />
          </nav>

          <div className="flex items-center gap-1">
            {site.features.themeToggle ? <ThemeToggle label={ui.toggleTheme} /> : null}
            <Button asChild className="ml-2 hidden h-10 lg:inline-flex">
              <SmartLink href={nav.cta.href} externalLabel={ui.externalLinkSuffix}>
                {nav.cta.label}
              </SmartLink>
            </Button>
            <MobileMenu
              links={nav.main}
              cta={nav.cta}
              title={ui.menuTitle}
              openLabel={ui.openMenu}
              closeLabel={ui.closeMenu}
              externalLabel={ui.externalLinkSuffix}
              callLabel={ui.callNow}
              telHref={tel}
            />
          </div>
        </Container>
      </header>
    </>
  );
}
