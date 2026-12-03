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
          className="flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#10243E] px-3 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#173254] active:scale-[0.98] transition-all"
        >
          <PhoneIcon className="h-4 w-4 text-[#F46B35]" aria-hidden="true" />
          <span>Call Now</span>
        </a>
        <Link
          href={quoteHref}
          className="flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#F46B35] px-3 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#E05A24] active:scale-[0.98] transition-all"
        >
          <span>Free Quote</span>
          <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
