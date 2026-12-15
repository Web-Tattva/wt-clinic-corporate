import Link from "next/link";

import { Badge, Button, Heading, Icon, Image, Section, SmartLink } from "@/components/primitives";
import { bookHref } from "@/lib/paths";
import { teamPath } from "@/lib/routes";
import type { Service, Site, TeamMember } from "@/lib/schema";
import { fillTemplate } from "@/lib/template";

import { ContactDetails } from "./contact-details";
import type { SectionBaseProps } from "./types";

type ServiceDetailProps = SectionBaseProps & {
  service: Service;
  /** Staff who offer this service (booking + profile links). */
  staff: TeamMember[];
  copy: Site["pages"]["services"]["detail"];
  site: Site;
};

/** Service / treatment page body: description, what is included, fee and duration, who does it, and a booking box. */
export function ServiceDetail({ service, staff, copy, site, tone, id }: ServiceDetailProps) {
  const { ui } = site;
  return (
    <Section tone={tone} aria-labelledby={id}>
      <div className="grid gap-12 lg:grid-cols-[1fr_22rem] lg:gap-16">
        <article className="flex flex-col gap-6">
          {service.image ? (
            <Image image={service.image} sizes="(min-width: 1024px) 60vw, 100vw" className="h-auto w-full rounded-2xl border" preload />
          ) : null}
          {service.description.map((p) => (
            <p key={p} className="text-lg text-muted-foreground">
              {p}
            </p>
          ))}
          {service.features.length > 0 ? (
            <div>
              <Heading id={id} level={2} size="md" className="mb-4">
                {copy.featuresTitle}
              </Heading>
              <ul className="grid gap-3 sm:grid-cols-2">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <Icon name="circle-check" className="mt-0.5 size-5 text-success" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
          {staff.length > 0 ? (
            <div>
              <Heading level={2} size="md" className="mb-4">
                {copy.staffTitle}
              </Heading>
              <ul className="grid gap-3 sm:grid-cols-2">
                {staff.map((member) => (
                  <li key={member.slug}>
                    <Link href={teamPath(member.slug)} className="flex items-center gap-3 rounded-xl border p-3 transition-colors hover:border-primary">
                      {member.image ? (
                        <Image image={member.image} sizes="48px" className="size-12 rounded-full object-cover" />
                      ) : (
                        <span className="flex size-12 items-center justify-center rounded-full bg-accent text-primary">
                          <Icon name="user-round" />
                        </span>
                      )}
                      <span className="flex flex-col">
                        <span className="font-semibold">{member.name}</span>
                        <span className="text-sm text-muted-foreground">{member.role}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
          <Button asChild variant="ghost" className="self-start">
            <SmartLink href="/services">
              <Icon name="arrow-right" className="size-4 rotate-180" />
              {ui.backToServices}
            </SmartLink>
          </Button>
        </article>

        <aside className="flex h-fit flex-col gap-5 rounded-2xl border bg-card p-6 shadow-sm lg:sticky lg:top-[calc(var(--wt-header)+1.5rem)]">
          {service.price || service.durationMins ? (
            <div className="flex flex-wrap items-end gap-x-6 gap-y-3">
              {service.price ? (
                <div>
                  <p className="text-sm text-muted-foreground">{copy.priceTitle}</p>
                  <Badge variant="secondary" className="mt-1 px-3 py-1 text-lg font-bold">
                    {service.price}
                  </Badge>
                </div>
              ) : null}
              {service.durationMins ? (
                <div>
                  <p className="text-sm text-muted-foreground">{ui.services.duration}</p>
                  <p className="mt-1 flex items-center gap-1.5 text-lg font-semibold">
                    <Icon name="clock" className="size-4 text-primary" />
                    {fillTemplate(ui.services.minutes, { mins: String(service.durationMins) })}
                  </p>
                </div>
              ) : null}
              <p className="w-full text-xs text-muted-foreground">{copy.priceNote}</p>
            </div>
          ) : null}
          <div>
            <Heading level={2} size="md">
              {copy.ctaTitle}
            </Heading>
            {copy.ctaSubtitle ? <p className="mt-2 text-muted-foreground">{copy.ctaSubtitle}</p> : null}
          </div>
          {service.bookable ? (
            <Button asChild className="h-12 text-base">
              <Link href={bookHref({ service: service.slug })} prefetch={false}>
                <Icon name="calendar-check" className="size-5" />
                {ui.services.book}
              </Link>
            </Button>
          ) : null}
          <ContactDetails site={site} compact />
        </aside>
      </div>
    </Section>
  );
}
