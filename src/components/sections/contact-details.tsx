import { BrandIcon, Button, Icon } from "@/components/primitives";
import type { Site } from "@/lib/schema";
import { directionsHref, formatAddress, hoursRows, mailtoHref, telHref, whatsappHref } from "@/lib/site-utils";

/**
 * Phone, WhatsApp, email, address and opening hours, with one-tap actions.
 * compact: actions only, stacked full-width (for sidebars).
 * columns: details and hours side by side on large screens (full-width sections).
 */
export function ContactDetails({ site, compact = false, columns = false }: { site: Site; compact?: boolean; columns?: boolean }) {
  const { ui, contact } = site;
  const rows = hoursRows(site, ui);

  const actions = (
    <div className={compact ? "grid gap-3" : "flex flex-wrap gap-3"}>
      <Button asChild className="h-11">
        <a href={telHref(contact.phone)}>
          <Icon name="phone" className="size-4" />
          {ui.callNow}
        </a>
      </Button>
      <Button asChild className="h-11 bg-whatsapp text-whatsapp-foreground hover:bg-whatsapp/90">
        <a href={whatsappHref(site)} target="_blank" rel="noopener noreferrer">
          <BrandIcon name="whatsapp" className="size-4" />
          {ui.whatsapp}
          <span className="sr-only"> {ui.externalLinkSuffix}</span>
        </a>
      </Button>
      <Button asChild variant="outline" className="h-11">
        <a href={directionsHref(site)} target="_blank" rel="noopener noreferrer">
          <Icon name="navigation" className="size-4" />
          {ui.getDirections}
          <span className="sr-only"> {ui.externalLinkSuffix}</span>
        </a>
      </Button>
    </div>
  );

  if (compact) return actions;

  return (
    <div className={columns ? "grid gap-8 lg:grid-cols-2 lg:gap-12" : "grid gap-8"}>
      <div className="grid content-start gap-8">
      {/* dl > div > (dt, dd) only: icons live inside <dt> to keep the list valid. */}
      <dl className="grid gap-5">
        <div className="grid gap-1">
          <dt className="flex items-center gap-2 text-sm text-muted-foreground">
            <Icon name="phone" className="size-4 text-primary" />
            {ui.contactInfo.phone}
          </dt>
          <dd className="pl-6">
            <a href={telHref(contact.phone)} className="font-medium hover:underline">
              {contact.phone}
            </a>
          </dd>
        </div>
        <div className="grid gap-1">
          <dt className="flex items-center gap-2 text-sm text-muted-foreground">
            <Icon name="mail" className="size-4 text-primary" />
            {ui.contactInfo.email}
          </dt>
          <dd className="pl-6">
            <a href={mailtoHref(contact.email)} className="font-medium break-all hover:underline">
              {contact.email}
            </a>
          </dd>
        </div>
        <div className="grid gap-1">
          <dt className="flex items-center gap-2 text-sm text-muted-foreground">
            <Icon name="map-pin" className="size-4 text-primary" />
            {ui.contactInfo.address}
          </dt>
          <dd className="pl-6">
            <address className="not-italic">{formatAddress(site)}</address>
          </dd>
        </div>
      </dl>

      {actions}
      </div>

      <div>
        <h3 className="mb-3 flex items-center gap-2 font-heading text-lg font-semibold">
          <Icon name="clock" className="text-primary" />
          {ui.contactInfo.hours}
        </h3>
        <table className="w-full max-w-md text-sm">
          <tbody>
            {rows.map((row) => (
              <tr key={row.day} className="border-b last:border-0">
                <th scope="row" className="py-2 pr-4 text-left font-medium">
                  {row.label}
                </th>
                <td className={row.closed ? "py-2 text-right text-muted-foreground" : "py-2 text-right"}>
                  {row.value}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {contact.hoursNote ? <p className="mt-3 text-sm text-muted-foreground">{contact.hoursNote}</p> : null}
      </div>
    </div>
  );
}
