"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PhoneIcon, ArrowRightIcon } from "@heroicons/react/24/solid";
import { COMPANY_INFO } from "@/data/siteData";

export default function MobileStickyBar() {
  const pathname = usePathname();
  const quoteHref = pathname === "/" ? "#contact-section" : "/contact";

  return (
    <div
      className="fixed bottom-0 inset-x-0 z-40 lg:hidden bg-white border-t border-slate-200 p-2.5 shadow-2xl"
      role="region"
      aria-label="Quick Mobile Contact Actions"
    >
      <div className="mx-auto max-w-xl grid grid-cols-2 gap-2.5">
        <a
          href={COMPANY_INFO.phoneHref}
          className="flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#0B2239] px-3 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-[#102D4A] active:scale-[0.98] transition-all"
        >
          <PhoneIcon className="h-4 w-4 text-[#F97316]" aria-hidden="true" />
          <span>Call Now</span>
        </a>
        <Link
          href={quoteHref}
          className="flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#F97316] px-3 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-[#EA580C] active:scale-[0.98] transition-all"
        >
          <span>Free Quote</span>
          <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
