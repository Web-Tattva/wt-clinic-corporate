import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/primitives";
import type { Faq } from "@/lib/schema";

/** FAQ accordion. Answers stay in the HTML (closed panels are hidden, not removed) for SEO. */
export function FaqList({ faqs, headingLevel = 3 }: { faqs: Faq[]; headingLevel?: 2 | 3 }) {
  return (
    <Accordion type="single" collapsible className="mx-auto w-full max-w-3xl">
      {faqs.map((faq, i) => (
        <AccordionItem key={faq.question} value={`faq-${i}`}>
          <AccordionTrigger headingLevel={headingLevel} className="py-5 text-base">{faq.question}</AccordionTrigger>
          <AccordionContent className="text-base text-muted-foreground">{faq.answer}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
