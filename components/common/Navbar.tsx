"use client";

import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { MapPinIcon, PhoneIcon } from "@heroicons/react/24/solid";
import { COMPANY_INFO } from "@/data/siteData";
import { NAVIGATION_ITEMS, type NavigationItem } from "@/data/navigation";
import BrandLogo from "./BrandLogo";
import Container from "./Container";
import DesktopNavbar from "@/components/navigation/DesktopNavbar";
import {
  MobileNavbarControls,
  MobileNavbarDrawer,
} from "@/components/navigation/MobileNavbar";

export interface NavbarProps {
  navItems?: readonly NavigationItem[];
}

export default function Navbar({ navItems = NAVIGATION_ITEMS }: NavbarProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const estimateHref =
    pathname === "/" ? "#contact-section" : "/contact/get-a-free-estimate";

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top Utility Bar */}
      <div className="bg-[#10243E] text-white text-xs sm:text-[13px] border-b border-white/10">
        <Container className="flex items-center justify-center sm:justify-between py-2">
          <p className="hidden sm:flex items-center gap-1.5 text-slate-200 min-w-0">
            <MapPinIcon
              className="h-4 w-4 shrink-0 text-[#F46B35]"
              aria-hidden="true"
            />
            <span className="truncate font-medium">
              {COMPANY_INFO.serviceAreaHeadline}
            </span>
          </p>

          <address className="not-italic flex items-center gap-4 shrink-0">
            <a
              href={COMPANY_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 font-semibold tracking-wide text-white hover:text-[#F46B35] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F46B35] rounded px-1 py-0.5 transition-colors"
              aria-label={`Call ELA Moving at ${COMPANY_INFO.phoneDisplay}`}
            >
              <PhoneIcon
                className="h-3.5 w-3.5 shrink-0 text-[#F46B35]"
                aria-hidden="true"
              />
              <span>{COMPANY_INFO.phoneDisplay}</span>
              <span className="hidden xs:inline sm:hidden text-[11px] font-medium text-slate-300 ml-1">
                &bull; Greater Boston, MA
              </span>
            </a>

            <div className="hidden sm:flex items-center gap-3 border-l border-white/20 pl-4">
              <a
                href={COMPANY_INFO.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="ELA Moving on Facebook"
                className="text-slate-300 hover:text-[#F46B35] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F46B35] rounded transition-colors"
              >
                <svg
                  className="h-4 w-4 fill-current"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                </svg>
              </a>
              <a
                href={COMPANY_INFO.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="ELA Moving on Instagram"
                className="text-slate-300 hover:text-[#F46B35] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F46B35] rounded transition-colors"
              >
                <svg
                  className="h-4 w-4 fill-current"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
            </div>
          </address>
        </Container>
      </div>

      {/* Main Sticky Header */}
      <nav
        aria-label="Primary Navigation"
        className={`bg-white/98 backdrop-blur-md transition-shadow duration-200 ${
          scrolled ? "shadow-md" : "border-b border-[#E5E7EB]"
        }`}
      >
        <Container className="flex items-center justify-between gap-2 h-[64px] sm:h-[74px]">
          <BrandLogo />

          <DesktopNavbar
            items={navItems}
            pathname={pathname}
            estimateHref={estimateHref}
          />

          <MobileNavbarControls
            mobileOpen={mobileOpen}
            onToggle={() => setMobileOpen((prev) => !prev)}
            estimateHref={estimateHref}
            menuButtonRef={menuButtonRef}
          />
        </Container>
      </nav>

      <MobileNavbarDrawer
        items={navItems}
        pathname={pathname}
        estimateHref={estimateHref}
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        menuButtonRef={menuButtonRef}
      />
    </header>
  );
}
