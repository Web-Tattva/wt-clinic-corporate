import { ContactForm } from "@/components/features/contact-form";
import { Heading, Section } from "@/components/primitives";
import type { Site } from "@/lib/schema";

import { ContactDetails } from "./contact-details";
import type { SectionBaseProps } from "./types";

type ContactMainProps = SectionBaseProps & {
  site: Site;
  services: { value: string; label: string }[];
  privacyHref: string | null;
};

/** Contact page body: message form + direct contact details and hours. */
export function ContactMain({ site, services, privacyHref, tone, id }: ContactMainProps) {
  const { ui } = site;
  const page = site.pages.contact;
  return (
    <Section tone={tone} aria-labelledby={id}>
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <Heading id={id} level={2} size="lg" className="mb-2">
            {page.form.title}
          </Heading>
          {page.form.subtitle ? <p className="mb-8 text-muted-foreground">{page.form.subtitle}</p> : null}
          <ContactForm
            copy={ui.form}
            privacy={{ label: ui.cookie.policyLink, href: privacyHref }}
            services={services}
            endpoint={site.forms.endpoint}
          />
        </div>
        <div>
          <Heading level={2} size="lg" className="mb-8">
            {page.info.title}
          </Heading>
          <ContactDetails site={site} />
        </div>
      </div>
    </Section>
  );
}
