import React from "react";
import Link from "next/link";
import { ChevronRightIcon } from "@heroicons/react/24/solid";
import type { HeadingTag } from "@/data/siteData";
import Container from "@/components/common/Container";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface InnerPageHeroProps {
  headingTag?: HeadingTag;
  breadcrumbs?: BreadcrumbItem[];
  title: string;
  highlightedTitle?: string;
  description?: React.ReactNode;
}

export default function InnerPageHero({
  headingTag: Heading = "h1",
  breadcrumbs = [],
  title,
  highlightedTitle,
  description,
}: InnerPageHeroProps) {
  return (
    <header className="bg-[#10243E] text-white py-12 sm:py-16 border-b border-white/10">
      <Container>
        {breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-slate-300">
              {breadcrumbs.map((crumb, idx) => {
                const isLast = idx === breadcrumbs.length - 1;
                return (
                  <li
                    key={`${crumb.label}-${idx}`}
                    className="inline-flex items-center gap-1.5"
                  >
                    {crumb.href && !isLast ? (
                      <Link
                        href={crumb.href}
                        className="rounded hover:text-[#F46B35] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F46B35] transition-colors"
                      >
                        {crumb.label}
                      </Link>
                    ) : (
                      <span
                        aria-current={isLast ? "page" : undefined}
                        className={
                          isLast ? "text-[#F46B35]" : "text-slate-300"
                        }
                      >
                        {crumb.label}
                      </span>
                    )}
                    {!isLast && (
                      <ChevronRightIcon
                        className="h-3.5 w-3.5 text-slate-500"
                        aria-hidden="true"
                      />
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>
        )}

        <div className="max-w-3xl">
          <Heading className="heading-hero font-extrabold text-white">
            {title}
            {highlightedTitle && (
              <>
                {" "}
                <span className="text-[#F46B35]">{highlightedTitle}</span>
              </>
            )}
          </Heading>
          {description && (
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-slate-300">
              {description}
            </p>
          )}
        </div>
      </Container>
    </header>
  );
}
