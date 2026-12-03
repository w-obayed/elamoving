"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  PhoneIcon,
  ChevronDownIcon,
  Bars3Icon,
  XMarkIcon,
  ArrowRightIcon,
} from "@heroicons/react/24/solid";
import { COMPANY_INFO } from "@/data/siteData";
import {
  NAVIGATION_ITEMS,
  isNavigationItemActive,
  type NavigationItem,
} from "@/data/navigation";
import BrandLogo from "@/components/common/BrandLogo";

export interface MobileNavbarProps {
  items?: readonly NavigationItem[];
  pathname: string;
  estimateHref: string;
}

/**
 * Strictly preserves the existing mobile/tablet controls, hamburger button,
 * slide-out drawer design, spacing, colors, typography, and animations,
 * integrating the updated navigation hierarchy cleanly.
 */
export function MobileNavbarControls({
  mobileOpen,
  onToggle,
  estimateHref,
  menuButtonRef,
}: {
  mobileOpen: boolean;
  onToggle: () => void;
  estimateHref: string;
  menuButtonRef: React.RefObject<HTMLButtonElement | null>;
}) {
  return (
    <div className="flex xl:hidden items-center gap-2 sm:gap-3 shrink-0">
      <a
        href={COMPANY_INFO.phoneHref}
        className="hidden md:inline-flex xl:hidden h-[44px] items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-[#F5F7FA] px-3.5 text-sm font-semibold text-[#10243E] hover:border-[#10243E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F46B35] transition-colors whitespace-nowrap"
      >
        <PhoneIcon className="h-4 w-4 text-[#F46B35]" aria-hidden="true" />
        <span>{COMPANY_INFO.phoneDisplay}</span>
      </a>

      <Link
        href={estimateHref}
        className="inline-flex xl:hidden items-center justify-center rounded-lg bg-[#F46B35] px-2.5 xs:px-3.5 sm:px-4 h-[40px] sm:h-[44px] text-[11px] xs:text-xs sm:text-sm font-semibold text-white shadow-sm hover:bg-[#E05A24] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F46B35] focus-visible:ring-offset-2 active:scale-[0.98] transition-all whitespace-nowrap"
      >
        <span className="sm:hidden">Free Quote</span>
        <span className="hidden sm:inline">Get a Free Estimate</span>
      </Link>

      <button
        ref={menuButtonRef}
        type="button"
        onClick={onToggle}
        aria-expanded={mobileOpen}
        aria-controls="mobile-navigation-drawer"
        aria-label={
          mobileOpen ? "Close navigation menu" : "Open navigation menu"
        }
        className="inline-flex xl:hidden h-11 w-11 min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#E5E7EB] text-[#10243E] hover:bg-[#F5F7FA] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F46B35] active:bg-slate-200 transition-colors cursor-pointer"
      >
        {mobileOpen ? (
          <XMarkIcon className="h-6 w-6" aria-hidden="true" />
        ) : (
          <Bars3Icon className="h-6 w-6" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}

export function MobileNavbarDrawer({
  items = NAVIGATION_ITEMS,
  pathname,
  estimateHref,
  mobileOpen,
  onClose,
  menuButtonRef,
}: MobileNavbarProps & {
  mobileOpen: boolean;
  onClose: () => void;
  menuButtonRef: React.RefObject<HTMLButtonElement | null>;
}) {
  const shouldReduceMotion = useReducedMotion();
  const [openMobileAccordions, setOpenMobileAccordions] = useState<
    Record<string, boolean>
  >({});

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

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && mobileOpen) {
        onClose();
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen, onClose, menuButtonRef]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1280 && mobileOpen) {
        onClose();
      }
    };
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, [mobileOpen, onClose]);

  const toggleMobileAccordion = (accordionKey: string) => {
    setOpenMobileAccordions((prev) => ({
      ...prev,
      [accordionKey]: !prev[accordionKey],
    }));
  };

  return (
    <AnimatePresence>
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="fixed inset-0 z-50 xl:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation Menu"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.22 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            onClick={onClose}
          />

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
            <div className="flex items-center justify-between border-b border-[#E5E7EB] px-5 py-4">
              <BrandLogo />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="inline-flex h-11 w-11 min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-[#64748B] hover:bg-[#F5F7FA] hover:text-[#10243E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F46B35] cursor-pointer"
              >
                <XMarkIcon className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>

            <nav
              aria-label="Mobile Navigation"
              className="flex-1 overflow-y-auto px-5 py-3"
            >
              <ul>
                {items.map((item) => {
                  if (item.children && item.children.length > 0) {
                    const isExpanded = !!openMobileAccordions[item.id];
                    const isParentActive = isNavigationItemActive(
                      item,
                      pathname
                    );
                    const accordionId = `mobile-submenu-${item.id}`;

                    return (
                      <li key={item.id} className="border-b border-[#E5E7EB]">
                        <button
                          type="button"
                          onClick={() => toggleMobileAccordion(item.id)}
                          aria-expanded={isExpanded}
                          aria-controls={accordionId}
                          className={`flex w-full min-h-[48px] items-center justify-between py-3 text-base font-bold focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F46B35] rounded cursor-pointer ${
                            isParentActive ? "text-[#F46B35]" : "text-[#10243E]"
                          }`}
                        >
                          <span>{item.label}</span>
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
                              id={accordionId}
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{
                                duration: shouldReduceMotion ? 0 : 0.2,
                              }}
                              className="overflow-hidden"
                            >
                              <ul className="ml-2 mb-3 space-y-1 border-l-2 border-[#F46B35]/40 pl-3.5">
                                {item.children.map((child) => {
                                  if (
                                    child.children &&
                                    child.children.length > 0
                                  ) {
                                    const nestedKey = `${item.id}-${child.id}`;
                                    const isNestedExpanded =
                                      !!openMobileAccordions[nestedKey];
                                    const isNestedActive =
                                      isNavigationItemActive(child, pathname);
                                    const nestedAccordionId = `mobile-submenu-${nestedKey}`;

                                    return (
                                      <li key={child.id}>
                                        <button
                                          type="button"
                                          onClick={() =>
                                            toggleMobileAccordion(nestedKey)
                                          }
                                          aria-expanded={isNestedExpanded}
                                          aria-controls={nestedAccordionId}
                                          className={`flex w-full items-center justify-between rounded-md py-2.5 text-sm font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F46B35] transition-colors cursor-pointer ${
                                            isNestedActive
                                              ? "text-[#F46B35]"
                                              : "text-[#10243E] hover:text-[#F46B35]"
                                          }`}
                                        >
                                          <span>{child.label}</span>
                                          <ChevronDownIcon
                                            className={`h-4 w-4 text-[#64748B] transition-transform duration-200 ${
                                              isNestedExpanded
                                                ? "rotate-180 text-[#F46B35]"
                                                : ""
                                            }`}
                                            aria-hidden="true"
                                          />
                                        </button>

                                        <AnimatePresence initial={false}>
                                          {isNestedExpanded && (
                                            <motion.div
                                              id={nestedAccordionId}
                                              initial={{ height: 0, opacity: 0 }}
                                              animate={{
                                                height: "auto",
                                                opacity: 1,
                                              }}
                                              exit={{ height: 0, opacity: 0 }}
                                              transition={{
                                                duration: shouldReduceMotion
                                                  ? 0
                                                  : 0.2,
                                              }}
                                              className="overflow-hidden"
                                            >
                                              <ul className="ml-2 mb-2 space-y-1 border-l-2 border-[#F46B35]/40 pl-3">
                                                {child.children.map(
                                                  (nestedChild) => {
                                                    if (!nestedChild.href)
                                                      return null;
                                                    const isLeafActive =
                                                      pathname ===
                                                      nestedChild.href;

                                                    return (
                                                      <li key={nestedChild.id}>
                                                        <Link
                                                          href={
                                                            nestedChild.href
                                                          }
                                                          aria-current={
                                                            isLeafActive
                                                              ? "page"
                                                              : undefined
                                                          }
                                                          onClick={onClose}
                                                          className={`block rounded-md py-2 text-sm font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F46B35] transition-colors ${
                                                            isLeafActive
                                                              ? "text-[#F46B35]"
                                                              : "text-[#64748B] hover:text-[#F46B35]"
                                                          }`}
                                                        >
                                                          {nestedChild.label}
                                                        </Link>
                                                      </li>
                                                    );
                                                  }
                                                )}
                                              </ul>
                                            </motion.div>
                                          )}
                                        </AnimatePresence>
                                      </li>
                                    );
                                  }

                                  if (!child.href) return null;
                                  const isChildActive = pathname === child.href;

                                  return (
                                    <li key={child.id}>
                                      <Link
                                        href={child.href}
                                        aria-current={
                                          isChildActive ? "page" : undefined
                                        }
                                        onClick={onClose}
                                        className={`block rounded-md py-2.5 text-sm font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F46B35] transition-colors ${
                                          isChildActive
                                            ? "text-[#F46B35]"
                                            : "text-[#64748B] hover:text-[#F46B35]"
                                        }`}
                                      >
                                        {child.label}
                                      </Link>
                                    </li>
                                  );
                                })}
                              </ul>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </li>
                    );
                  }

                  if (!item.href) return null;
                  const isActive = isNavigationItemActive(item, pathname);

                  return (
                    <li key={item.id}>
                      <Link
                        href={item.href}
                        aria-current={isActive ? "page" : undefined}
                        onClick={onClose}
                        className={`flex min-h-[48px] items-center border-b border-[#E5E7EB] py-3 text-base font-bold focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F46B35] rounded transition-colors ${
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
            </nav>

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
                onClick={onClose}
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
  );
}
