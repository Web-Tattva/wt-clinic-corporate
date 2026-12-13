/**
 * Pure helpers that derive links and display values from site.json data.
 * No data access here (that is src/lib/data.ts); these only transform values.
 * Server-side helpers: this module imports the schemas (zod). Client components
 * should import from ./paths instead.
 */
import type { Day, Site, UiStrings } from "./schema";
import { DAYS } from "./schema";
import { fillTemplate } from "./template";

/** "+91 98765 43210" -> "tel:+919876543210" */
export function telHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

export function mailtoHref(email: string): string {
  return `mailto:${email}`;
}

/** wa.me link with a prefilled message ({name} -> business name). */
export function whatsappHref(site: Site): string {
  const text = fillTemplate(site.contact.whatsappMessage, { name: site.business.name });
  return `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(text)}`;
}

/** Google Maps directions URL (opens the app on mobile). */
export function directionsHref(site: Site): string {
  const { lat, lng } = site.contact.geo;
  return `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
}

/** Keyless Google Maps embed URL for the click-to-load map. */
export function mapEmbedSrc(site: Site): string {
  const { lat, lng } = site.contact.geo;
  const q = encodeURIComponent(`${site.business.name}, ${site.contact.address.city}`);
  return `https://www.google.com/maps?q=${q}&ll=${lat},${lng}&z=16&output=embed`;
}

export function formatAddress(site: Site): string {
  const a = site.contact.address;
  return [a.street, a.locality, `${a.city} ${a.postalCode}`, a.region].filter(Boolean).join(", ");
}

/** Absolute canonical URL for a path, honouring trailingSlash: true. */
export function absoluteUrl(site: Site, path = "/"): string {
  const withSlash = path.endsWith("/") ? path : `${path}/`;
  return new URL(withSlash, `${site.url}/`).toString();
}

/** Copyright line with {year} and {name} filled. */
export function copyrightText(site: Site): string {
  return fillTemplate(site.footer.copyright, {
    year: String(new Date().getFullYear()),
    name: site.business.name,
  });
}

export type HoursRow = { day: Day; label: string; value: string; closed: boolean };

/** One row per weekday (Mon..Sun) for an opening-hours table. */
export function hoursRows(site: Site, ui: UiStrings): HoursRow[] {
  return DAYS.map((day) => {
    const slots = site.contact.hours.filter((h) => h.days.includes(day));
    return {
      day,
      label: ui.days[day],
      value: slots.length ? slots.map((s) => `${s.opens} – ${s.closes}`).join(", ") : ui.contactInfo.closed,
      closed: slots.length === 0,
    };
  });
}

