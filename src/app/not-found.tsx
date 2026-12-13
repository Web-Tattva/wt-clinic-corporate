import type { Metadata } from "next";

import { Button, Container, Heading, SmartLink } from "@/components/primitives";
import { getUi } from "@/lib/data";

export async function generateMetadata(): Promise<Metadata> {
  const ui = await getUi();
  return { title: ui.notFound.title, robots: { index: false, follow: true } };
}

export default async function NotFound() {
  const ui = await getUi();
  return (
    <Container size="narrow" className="flex flex-col items-center gap-5 py-section text-center">
      <p className="font-heading text-6xl font-extrabold text-highlight">{ui.notFound.code}</p>
      <Heading level={1} size="xl">
        {ui.notFound.title}
      </Heading>
      <p className="text-lg text-muted-foreground">{ui.notFound.message}</p>
      <Button asChild size="lg" className="h-12">
        <SmartLink href="/">{ui.notFound.cta}</SmartLink>
      </Button>
    </Container>
  );
}
