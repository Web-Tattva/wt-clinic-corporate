import { Container, Icon, Image } from "@/components/primitives";
import type { Client, SectionCopy } from "@/lib/schema";
import { cn } from "@/lib/utils";

import type { SectionBaseProps } from "./types";

type ClientLogosProps = SectionBaseProps & {
  copy: SectionCopy;
  clients: Client[];
  sampleLabel: string;
};

/**
 * "Trusted by" row of client logos. Each client is a neutral wordmark (icon + name in the
 * heading font, greyed) unless a real `logo` image is given. Sample clients show one
 * "Sample" tag for the row.
 */
export function ClientLogos({ copy, clients, sampleLabel, tone = "default", id }: ClientLogosProps) {
  if (clients.length === 0) return null;
  const anySample = clients.some((c) => c.sample);
  return (
    <section aria-labelledby={id} className={cn("py-section-sm", tone === "surface" && "bg-surface")}>
      <Container>
        <div className="mb-8 flex flex-col items-center gap-2 text-center">
          <h2 id={id} className="text-xl font-semibold sm:text-2xl">
            {copy.title}
          </h2>
          {copy.subtitle ? <p className="max-w-2xl text-muted-foreground">{copy.subtitle}</p> : null}
          {anySample ? <span className="rounded-sm border px-1.5 text-xs text-muted-foreground">{sampleLabel}</span> : null}
        </div>
        <ul className="grid grid-cols-2 border-t border-l sm:grid-cols-3 lg:grid-cols-6">
          {clients.map((client) => (
            <li
              key={client.name}
              className="flex min-h-24 flex-col items-center justify-center gap-1 border-r border-b px-3 py-4 text-center text-muted-foreground grayscale transition-colors hover:text-foreground"
            >
              {client.logo ? (
                <Image image={client.logo} sizes="160px" noPlaceholder className="h-10 w-auto object-contain" />
              ) : (
                <>
                  <span className="flex items-center gap-1.5 font-heading text-base leading-tight font-bold tracking-tight">
                    <Icon name={client.icon} className="size-5 shrink-0" />
                    {client.name}
                  </span>
                  {client.sector ? <span className="text-[0.7rem] tracking-wider uppercase">{client.sector}</span> : null}
                </>
              )}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
