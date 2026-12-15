import { Icon } from "@/components/primitives";
import type { Faq } from "@/lib/schema";

/**
 * FAQ list built on native <details>/<summary>: keyboard and screen-reader accessible,
 * zero JavaScript, answers stay in the HTML for SEO. The chevron turns with a CSS transition.
 */
export function FaqList({ faqs, headingLevel = 3 }: { faqs: Faq[]; headingLevel?: 2 | 3 }) {
  const Question = `h${headingLevel}` as const;
  return (
    <div className="mx-auto w-full max-w-3xl divide-y border-y">
      {faqs.map((faq) => (
        <details key={faq.question} className="group">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 font-medium hover:text-primary [&::-webkit-details-marker]:hidden">
            <Question className="text-base font-medium">{faq.question}</Question>
            <Icon name="chevron-right" className="size-5 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-90" />
          </summary>
          <p className="pb-5 text-muted-foreground">{faq.answer}</p>
        </details>
      ))}
    </div>
  );
}
