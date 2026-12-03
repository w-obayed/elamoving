"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRightIcon, PhoneIcon } from "@heroicons/react/24/solid";
import { COMPANY_INFO } from "@/data/siteData";
import {
  NAVIGATION_ITEMS,
  isNavigationItemActive,
  type NavigationItem,
} from "@/data/navigation";
import DesktopDropdown from "./DesktopDropdown";

export interface DesktopNavbarProps {
  items?: readonly NavigationItem[];
  pathname: string;
  estimateHref: string;
}

export default function DesktopNavbar({
  items = NAVIGATION_ITEMS,
  pathname,
  estimateHref,
}: DesktopNavbarProps) {
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);
  const navListRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    setOpenDropdownId(null);
  }, [pathname]);

  useEffect(() => {
    if (!openDropdownId) return undefined;

    const handlePointerDownOutside = (e: MouseEvent | TouchEvent) => {
      if (
        navListRef.current &&
        !navListRef.current.contains(e.target as Node)
      ) {
        setOpenDropdownId(null);
      }
    };

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenDropdownId(null);
      }
    };

    document.addEventListener("mousedown", handlePointerDownOutside);
    document.addEventListener("touchstart", handlePointerDownOutside, {
      passive: true,
    });
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handlePointerDownOutside);
      document.removeEventListener("touchstart", handlePointerDownOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [openDropdownId]);

  return (
    <>
      {/* Desktop Navigation Menu (>= 1280px) */}
      <ul
        ref={navListRef}
        className="hidden xl:flex items-center gap-0.5 2xl:gap-1.5 min-w-0"
      >
        {items.map((item, idx) => {
          if (item.children && item.children.length > 0) {
            const alignRight = idx >= items.length - 2;

            return (
              <DesktopDropdown
                key={item.id}
                item={item}
                pathname={pathname}
                isOpen={openDropdownId === item.id}
                align={alignRight ? "right" : "left"}
                onOpen={() => setOpenDropdownId(item.id)}
                onClose={() =>
                  setOpenDropdownId((prev) => (prev === item.id ? null : prev))
                }
                onToggle={() =>
                  setOpenDropdownId((prev) =>
                    prev === item.id ? null : item.id
                  )
                }
              />
            );
          }

          if (!item.href) return null;
          const isActive = isNavigationItemActive(item, pathname);

          return (
            <li key={item.id}>
              <Link
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`inline-block rounded-md px-1.5 2xl:px-2.5 py-2 text-[11.5px] 2xl:text-[12.5px] font-bold uppercase tracking-[0.03em] 2xl:tracking-[0.05em] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F46B35] transition-colors whitespace-nowrap ${
                  isActive
                    ? "text-[#F46B35]"
                    : "text-[#10243E] hover:text-[#F46B35]"
                }`}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>

      {/* Desktop Right Conversion Controls (>= 1280px) */}
      <div className="hidden xl:flex items-center gap-2 shrink-0">
        <Link
          href={estimateHref}
          className="group inline-flex h-[42px] 2xl:h-[46px] items-center gap-2 rounded-full bg-[#F46B35] px-4 2xl:px-5 text-[13px] 2xl:text-[14px] font-semibold text-white shadow-sm hover:bg-[#E05A24] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F46B35] focus-visible:ring-offset-2 active:scale-[0.98] transition-all whitespace-nowrap"
        >
          <span>Get A Quote</span>
          <span className="h-3.5 w-px bg-white/35" aria-hidden="true" />
          <ArrowRightIcon
            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
        <a
          href={COMPANY_INFO.phoneHref}
          aria-label={`Call ELA Moving at ${COMPANY_INFO.phoneDisplay}`}
          title={`Call ${COMPANY_INFO.phoneDisplay}`}
          className="inline-flex h-[42px] w-[42px] 2xl:h-[46px] 2xl:w-[46px] shrink-0 items-center justify-center rounded-full bg-[#F46B35] text-white shadow-sm hover:bg-[#10243E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F46B35] focus-visible:ring-offset-2 transition-colors"
        >
          <PhoneIcon className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </>
  );
}
