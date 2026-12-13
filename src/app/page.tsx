import type { Metadata } from "next";

import { YouTubeLite } from "@/components/features/youtube-lite";
import { Reveal } from "@/components/motion/reveal";
import { Button, Section, SectionHeading, SmartLink } from "@/components/primitives";
import { CtaBand } from "@/components/sections/cta-band";
import { FaqList } from "@/components/sections/faq-list";
import { Hero } from "@/components/sections/hero";
import { ServicesGrid } from "@/components/sections/services-grid";
import { StatsBand } from "@/components/sections/stats-band";
import { Testimonials } from "@/components/sections/testimonials";
import { getFaqs, getFeaturedServices, getSite, getStats, getTestimonials } from "@/lib/data";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite();
  const { seo } = site.pages.home;
  return pageMetadata(site, { title: seo.title, description: seo.description, path: "/" });
}

export default async function HomePage() {
  const [site, services, stats, testimonials, faqs] = await Promise.all([
    getSite(),
    getFeaturedServices(),
    getStats(),
    getTestimonials(),
    getFaqs(),
  ]);
  const { ui, youtube } = site;
  const page = site.pages.home;

  return (
    <>
      <Hero hero={page.hero} externalLabel={ui.externalLinkSuffix} />

      {services.length > 0 ? (
        <Section aria-labelledby="home-services">
          <SectionHeading id="home-services" {...page.services} />
          <ServicesGrid services={services} learnMoreLabel={ui.learnMore} />
          <div className="mt-10 flex justify-center">
            <Button asChild variant="outline" size="lg" className="h-12">
              <SmartLink href="/services">{ui.viewAll}</SmartLink>
            </Button>
          </div>
        </Section>
      ) : null}

      {stats.length > 0 ? (
        <Section tone="primary" size="sm">
          <StatsBand stats={stats} title={page.stats.title} />
        </Section>
      ) : null}

      {testimonials.length > 0 ? (
        <Section tone="surface" aria-labelledby="home-testimonials">
          <SectionHeading id="home-testimonials" {...page.testimonials} />
          <Testimonials testimonials={testimonials} sampleLabel={ui.sampleBadge} />
        </Section>
      ) : null}

      {youtube.featuredVideoId ? (
        <Section aria-labelledby="home-video" containerSize="narrow">
          <SectionHeading id="home-video" {...page.video} />
          <Reveal>
            <YouTubeLite
              videoId={youtube.featuredVideoId}
              title={youtube.featuredVideoTitle ?? page.video.title}
              playLabel={ui.video.play}
            />
          </Reveal>
        </Section>
      ) : null}

      {faqs.length > 0 ? (
        <Section tone="surface" aria-labelledby="home-faq">
          <SectionHeading id="home-faq" {...page.faq} />
          <FaqList faqs={faqs.slice(0, 5)} />
          {faqs.length > 5 ? (
            <div className="mt-8 flex justify-center">
              <Button asChild variant="outline" className="h-11">
                <SmartLink href="/faq">{ui.viewAll}</SmartLink>
              </Button>
            </div>
          ) : null}
        </Section>
      ) : null}

      <Section>
        <Reveal>
          <CtaBand {...page.cta} externalLabel={ui.externalLinkSuffix} />
        </Reveal>
      </Section>
    </>
  );
}
