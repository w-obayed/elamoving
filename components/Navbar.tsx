"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  MapPinIcon,
  PhoneIcon,
  ChevronDownIcon,
  Bars3Icon,
  XMarkIcon,
  ArrowRightIcon,
} from "@heroicons/react/24/solid";
import { COMPANY_INFO, NAV_ITEMS } from "@/data/siteData";

export function BrandLogo({ dark = false }: { dark?: boolean }) {
  return (
    <Link
      href="/"
      className="group inline-flex h-9 sm:h-11 w-auto items-center gap-1.5 sm:gap-2 shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F46B35] focus-visible:ring-offset-2 rounded-md"
      aria-label="ELA Moving Boston Home"
    >
      <div className="flex flex-col leading-none">
        <div className="flex items-baseline gap-1 font-extrabold tracking-tight text-base xs:text-lg sm:text-2xl italic">
          <span className={dark ? "text-white" : "text-[#10243E]"}>ELA</span>
          <span className="text-[#F46B35]">MOVING</span>
        </div>
        <div className="mt-0.5 flex items-center gap-1">
          <span className="h-[2.5px] w-10 xs:w-12 sm:w-14 rounded-full bg-[#F46B35]" />
          <span
            className={`h-[2px] w-4 xs:w-5 sm:w-6 rounded-full ${
              dark ? "bg-white/60" : "bg-[#10243E]/40"
            }`}
          />
        </div>
      </div>
      <svg
        viewBox="0 0 64 38"
        className="h-5 w-9 xs:h-6 xs:w-10 sm:h-8 sm:w-14 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
        aria-hidden="true"
      >
        <rect
          x="2"
          y="4"
          width="36"
          height="23"
          rx="2.5"
          fill={dark ? "#FFFFFF" : "#10243E"}
        />
        <path d="M7 11 L33 9 L31 13 L9 14 Z" fill="#F46B35" />
        <path
          d="M11 17 L32 16 L30 19 L12 19.5 Z"
          fill={dark ? "#10243E" : "#FFFFFF"}
          opacity="0.85"
        />
        <path
          d="M40 10 H52 L60 19 V27 H40 V10 Z"
          fill={dark ? "#FFFFFF" : "#10243E"}
        />
        <path
          d="M43 13 H50.5 L55.5 19 H43 V13 Z"
          fill={dark ? "#10243E" : "#F5F7FA"}
        />
        <rect x="2" y="25" width="58" height="3.5" rx="1.5" fill="#F46B35" />
        <circle
          cx="15"
          cy="30"
          r="5.5"
          fill={dark ? "#10243E" : "#FFFFFF"}
          stroke={dark ? "#FFFFFF" : "#10243E"}
          strokeWidth="2.5"
        />
        <circle
          cx="49"
          cy="30"
          r="5.5"
          fill={dark ? "#10243E" : "#FFFFFF"}
          stroke={dark ? "#FFFFFF" : "#10243E"}
          strokeWidth="2.5"
        />
      </svg>
    </Link>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDesktopDropdown, setOpenDesktopDropdown] = useState<string | null>(
    null
  );
  const [openMobileAccordions, setOpenMobileAccordions] = useState<
    Record<string, boolean>
  >({});
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock background body scroll cleanly while drawer is open
  useEffect(() => {
    if (mobileOpen) {
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prevOverflow;
      };
    }
    return undefined;
  }, [mobileOpen]);

  // Close drawer or desktop dropdown on Escape key
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (mobileOpen) {
          setMobileOpen(false);
          menuButtonRef.current?.focus();
        }
        setOpenDesktopDropdown(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  // Auto-close mobile drawer when viewport widens past xl (1280px)
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1280 && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, [mobileOpen]);

  // Reset open menus on route change
  useEffect(() => {
    setMobileOpen(false);
    setOpenDesktopDropdown(null);
  }, [pathname]);

  const toggleMobileAccordion = (label: string) => {
    setOpenMobileAccordions((prev) => ({
      ...prev,
      [label]: !prev[label],
    }));
  };

  const estimateHref = pathname === "/" ? "#contact-section" : "/contact";

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top Utility Bar */}
      <div className="bg-[#10243E] text-white text-xs sm:text-[13px] border-b border-white/10">
        <div className="mx-auto flex max-w-[1440px] items-center justify-center sm:justify-between px-4 sm:px-6 lg:px-10 xl:px-12 py-2">
          <div className="hidden sm:flex items-center gap-1.5 text-slate-200 min-w-0">
            <MapPinIcon
              className="h-4 w-4 shrink-0 text-[#F46B35]"
              aria-hidden="true"
            />
            <span className="truncate font-medium">
              {COMPANY_INFO.serviceAreaHeadline}
            </span>
          </div>

          <div className="flex items-center gap-4 shrink-0">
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
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <nav
        aria-label="Primary Navigation"
        className={`bg-white/98 backdrop-blur-md transition-shadow duration-200 ${
          scrolled ? "shadow-md" : "border-b border-[#E5E7EB]"
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-2 px-4 sm:px-6 lg:px-10 xl:px-12 h-[64px] sm:h-[74px]">
          <BrandLogo />

          {/* Desktop Navigation Links — Sized cleanly so all 8 links + CTA + phone disc fit comfortably at 1280px */}
          <div className="hidden xl:flex items-center gap-0.5 2xl:gap-1.5 min-w-0">
            {NAV_ITEMS.map((item) => {
              if (item.children) {
                const isOpen = openDesktopDropdown === item.label;
                return (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => setOpenDesktopDropdown(item.label)}
                    onMouseLeave={() => setOpenDesktopDropdown(null)}
                    onBlur={(e) => {
                      if (!e.currentTarget.contains(e.relatedTarget as Node)) {
                        setOpenDesktopDropdown(null);
                      }
                    }}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setOpenDesktopDropdown((prev) =>
                          prev === item.label ? null : item.label
                        )
                      }
                      aria-expanded={isOpen}
                      aria-haspopup="true"
                      className="inline-flex items-center gap-0.5 rounded-md px-1.5 2xl:px-2.5 py-2 text-[11.5px] 2xl:text-[12.5px] font-bold uppercase tracking-[0.03em] 2xl:tracking-[0.06em] text-[#10243E] hover:text-[#F46B35] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F46B35] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>{item.label}</span>
                      <ChevronDownIcon
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-[#F46B35]" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={
                            shouldReduceMotion
                              ? { opacity: 1 }
                              : { opacity: 0, y: 6 }
                          }
                          animate={{ opacity: 1, y: 0 }}
                          exit={
                            shouldReduceMotion
                              ? { opacity: 0 }
                              : { opacity: 0, y: 4 }
                          }
                          transition={{ duration: 0.16 }}
                          className="absolute left-0 top-full pt-2 w-72 z-50"
                        >
                          <div
                            role="menu"
                            className="rounded-xl bg-white p-2 shadow-xl border border-[#E5E7EB]"
                          >
                            {item.children.map((child) => (
                              <Link
                                key={child.label}
                                href={child.href}
                                role="menuitem"
                                onClick={() => setOpenDesktopDropdown(null)}
                                className="block rounded-lg px-3.5 py-2.5 hover:bg-[#F5F7FA] focus:bg-[#F5F7FA] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F46B35] transition-colors group"
                              >
                                <div className="text-sm font-semibold text-[#10243E] group-hover:text-[#F46B35] transition-colors">
                                  {child.label}
                                </div>
                                <p className="mt-0.5 text-xs text-[#64748B]">
                                  {child.description}
                                </p>
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`rounded-md px-1.5 2xl:px-2.5 py-2 text-[11.5px] 2xl:text-[12.5px] font-bold uppercase tracking-[0.03em] 2xl:tracking-[0.06em] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F46B35] transition-colors whitespace-nowrap ${
                    isActive
                      ? "text-[#F46B35]"
                      : "text-[#10243E] hover:text-[#F46B35]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          {/* Right CTAs & Mobile/Tablet Hamburger */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Desktop CTA (>= 1280px) — Loginet-style Pill CTA + Circular Call Disc */}
            <div className="hidden xl:flex items-center gap-2 shrink-0">
              <Link
                href={estimateHref}
                className="group inline-flex h-[42px] 2xl:h-[46px] items-center gap-2 rounded-full bg-[#F46B35] px-4 2xl:px-5 text-[13px] 2xl:text-[14px] font-semibold text-white shadow-sm hover:bg-[#E05A24] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F46B35] focus-visible:ring-offset-2 active:scale-[0.98] transition-all whitespace-nowrap"
              >
                <span>Get A Quote</span>
                <span
                  className="h-3.5 w-px bg-white/35"
                  aria-hidden="true"
                />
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

            {/* Tablet Quick Call Pill (768px – 1279px) */}
            <a
              href={COMPANY_INFO.phoneHref}
              className="hidden md:inline-flex xl:hidden h-[44px] items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-[#F5F7FA] px-3.5 text-sm font-semibold text-[#10243E] hover:border-[#10243E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F46B35] transition-colors whitespace-nowrap"
            >
              <PhoneIcon
                className="h-4 w-4 text-[#F46B35]"
                aria-hidden="true"
              />
              <span>{COMPANY_INFO.phoneDisplay}</span>
            </a>

            {/* Mobile & Tablet Free Quote CTA (< 1280px) */}
            <Link
              href={estimateHref}
              className="inline-flex xl:hidden items-center justify-center rounded-lg bg-[#F46B35] px-2.5 xs:px-3.5 sm:px-4 h-[40px] sm:h-[44px] text-[11px] xs:text-xs sm:text-sm font-semibold text-white shadow-sm hover:bg-[#E05A24] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F46B35] focus-visible:ring-offset-2 active:scale-[0.98] transition-all whitespace-nowrap"
            >
              <span className="sm:hidden">Free Quote</span>
              <span className="hidden sm:inline">Get a Free Estimate</span>
            </Link>

            {/* Mobile & Tablet Hamburger Toggle (44x44px min touch target) */}
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileOpen ? "Close Menu" : "Open Menu"}
              className="inline-flex xl:hidden h-11 w-11 min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#E5E7EB] text-[#10243E] hover:bg-[#F5F7FA] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F46B35] active:bg-slate-200 transition-colors cursor-pointer"
            >
              {mobileOpen ? (
                <XMarkIcon className="h-6 w-6" aria-hidden="true" />
              ) : (
                <Bars3Icon className="h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Animated Mobile & Tablet Slide-Out Drawer (< 1280px) */}
      <AnimatePresence>
        {mobileOpen && (
          <div
            id="mobile-navigation-drawer"
            className="fixed inset-0 z-50 xl:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation Menu"
          >
            {/* Semi-transparent Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.22 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-xs"
              onClick={() => setMobileOpen(false)}
            />

            {/* Slide-Out Drawer Panel */}
            <motion.div
              initial={shouldReduceMotion ? { x: 0 } : { x: "100%" }}
              animate={{ x: 0 }}
              exit={shouldReduceMotion ? { x: "100%" } : { x: "100%" }}
              transition={{
                type: "tween",
                duration: shouldReduceMotion ? 0 : 0.28,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="fixed inset-y-0 right-0 flex w-[86vw] max-w-[360px] flex-col bg-white shadow-2xl"
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between border-b border-[#E5E7EB] px-5 py-4">
                <BrandLogo />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close Menu"
                  className="inline-flex h-11 w-11 min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-[#64748B] hover:bg-[#F5F7FA] hover:text-[#10243E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F46B35] cursor-pointer"
                >
                  <XMarkIcon className="h-6 w-6" aria-hidden="true" />
                </button>
              </div>

              {/* Scrollable Nav Items & Accordions */}
              <div className="flex-1 overflow-y-auto px-5 py-3">
                {NAV_ITEMS.map((item) => {
                  if (item.children) {
                    const accordionLabel =
                      item.label === "Moving" ? "Moving Services" : item.label;
                    const isExpanded = !!openMobileAccordions[item.label];

                    return (
                      <div
                        key={item.label}
                        className="border-b border-[#E5E7EB]"
                      >
                        <button
                          type="button"
                          onClick={() => toggleMobileAccordion(item.label)}
                          aria-expanded={isExpanded}
                          className="flex w-full min-h-[48px] items-center justify-between py-3 text-base font-bold text-[#10243E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F46B35] rounded cursor-pointer"
                        >
                          <span>{accordionLabel}</span>
                          <ChevronDownIcon
                            className={`h-5 w-5 text-[#64748B] transition-transform duration-200 ${
                              isExpanded ? "rotate-180 text-[#F46B35]" : ""
                            }`}
                            aria-hidden="true"
                          />
                        </button>

                        <AnimatePresence initial={false}>
                          {isExpanded && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{
                                duration: shouldReduceMotion ? 0 : 0.2,
                              }}
                              className="overflow-hidden"
                            >
                              <div className="ml-2 mb-3 space-y-1 border-l-2 border-[#F46B35]/40 pl-3.5">
                                {item.children.map((child) => (
                                  <Link
                                    key={child.label}
                                    href={child.href}
                                    onClick={() => setMobileOpen(false)}
                                    className="block rounded-md py-2.5 text-sm font-semibold text-[#64748B] hover:text-[#F46B35] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F46B35] transition-colors"
                                  >
                                    {child.label}
                                  </Link>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  }

                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex min-h-[48px] items-center border-b border-[#E5E7EB] py-3 text-base font-bold focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F46B35] rounded transition-colors ${
                        isActive
                          ? "text-[#F46B35]"
                          : "text-[#10243E] hover:text-[#F46B35]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </div>

              {/* Pinned Drawer Footer CTA Block */}
              <div className="border-t border-[#E5E7EB] bg-[#F5F7FA] p-4 space-y-2.5">
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="flex w-full min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#10243E] px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#173254] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F46B35] transition-colors"
                >
                  <PhoneIcon
                    className="h-4 w-4 text-[#F46B35]"
                    aria-hidden="true"
                  />
                  <span>Call {COMPANY_INFO.phoneDisplay}</span>
                </a>
                <Link
                  href={estimateHref}
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#F46B35] px-4 py-3 text-sm font-semibold text-white shadow-md hover:bg-[#E05A24] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#10243E] transition-colors"
                >
                  <span>Get a Free Estimate</span>
                  <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </header>
  );
}
