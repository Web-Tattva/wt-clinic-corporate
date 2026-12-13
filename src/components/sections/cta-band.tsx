import { Button, Heading, SmartLink } from "@/components/primitives";
import type { Link } from "@/lib/schema";

type CtaBandProps = {
  title: string;
  subtitle?: string;
  primary: Link;
  secondary?: Link;
  externalLabel: string;
};

/** Closing call-to-action panel. */
export function CtaBand({ title, subtitle, primary, secondary, externalLabel }: CtaBandProps) {
  return (
    <div className="flex flex-col items-center gap-6 rounded-2xl bg-primary px-6 py-12 text-center text-primary-foreground sm:px-12">
      <Heading level={2} size="lg">
        {title}
      </Heading>
      {subtitle ? <p className="max-w-2xl text-lg opacity-90">{subtitle}</p> : null}
      <div className="flex flex-wrap justify-center gap-3">
        <Button asChild size="lg" variant="secondary" className="h-12 px-6 text-base">
          <SmartLink href={primary.href} externalLabel={externalLabel}>
            {primary.label}
          </SmartLink>
        </Button>
        {secondary ? (
          <Button
            asChild
            size="lg"
            variant="outline"
            className="h-12 border-primary-foreground/40 bg-transparent px-6 text-base text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
          >
            <SmartLink href={secondary.href} externalLabel={externalLabel}>
              {secondary.label}
            </SmartLink>
          </Button>
        ) : null}
      </div>
    </div>
  );
}
