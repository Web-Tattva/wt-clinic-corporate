import Link from "next/link";

import { Container, Heading } from "@/components/primitives";

type Crumb = { name: string; path: string };

type PageHeaderProps = {
  title: string;
  subtitle?: string;
  /** Breadcrumb trail including Home and the current page (last item is not linked). */
  breadcrumbs?: Crumb[];
  breadcrumbLabel?: string;
};

/** Top-of-page title block for inner pages. Renders the page's single <h1>. */
export function PageHeader({ title, subtitle, breadcrumbs, breadcrumbLabel }: PageHeaderProps) {
  return (
    <div className="border-b bg-surface">
      <Container className="py-section-sm">
        {breadcrumbs && breadcrumbs.length > 1 ? (
          <nav aria-label={breadcrumbLabel} className="mb-4 text-sm text-muted-foreground">
            <ol className="flex flex-wrap items-center gap-1.5">
              {breadcrumbs.map((crumb, i) => {
                const last = i === breadcrumbs.length - 1;
                return (
                  <li key={crumb.path} className="flex items-center gap-1.5">
                    {last ? (
                      <span aria-current="page" className="text-foreground">
                        {crumb.name}
                      </span>
                    ) : (
                      <>
                        <Link href={crumb.path} className="hover:text-foreground">
                          {crumb.name}
                        </Link>
                        <span aria-hidden="true">/</span>
                      </>
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>
        ) : null}
        <Heading level={1} size="xl">
          {title}
        </Heading>
        {subtitle ? <p className="mt-3 max-w-2xl text-lg text-muted-foreground">{subtitle}</p> : null}
      </Container>
    </div>
  );
}
