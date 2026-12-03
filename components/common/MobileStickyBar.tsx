"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PhoneIcon, ArrowRightIcon } from "@heroicons/react/24/solid";
import { COMPANY_INFO } from "@/data/siteData";

export interface MobileStickyBarProps {
  phoneHref?: string;
  callLabel?: string;
  quoteLabel?: string;
  homeQuoteHref?: string;
  defaultQuoteHref?: string;
}

export default function MobileStickyBar({
  phoneHref = COMPANY_INFO.phoneHref,
  callLabel = "Call Now",
  quoteLabel = "Free Quote",
  homeQuoteHref = "#contact-section",
  defaultQuoteHref = "/contact",
}: MobileStickyBarProps) {
  const pathname = usePathname();
  const quoteHref = pathname === "/" ? homeQuoteHref : defaultQuoteHref;

  return (
    <aside
      aria-label="Quick Mobile Contact Actions"
      className="fixed bottom-0 inset-x-0 z-40 lg:hidden bg-white border-t border-slate-200 p-2.5 shadow-2xl"
    >
      <div className="mx-auto max-w-xl grid grid-cols-2 gap-2.5">
        <a
          href={phoneHref}
          aria-label={`Call ELA Moving now at ${COMPANY_INFO.phoneDisplay}`}
          className="flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#10243E] px-3 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#173254] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F46B35] active:scale-[0.98] transition-all"
        >
          <PhoneIcon className="h-4 w-4 text-[#F46B35]" aria-hidden="true" />
          <span>{callLabel}</span>
        </a>
        <Link
          href={quoteHref}
          className="flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#F46B35] px-3 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#E05A24] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#10243E] active:scale-[0.98] transition-all"
        >
          <span>{quoteLabel}</span>
          <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </aside>
  );
}
