"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { ChevronDownIcon, ChevronRightIcon } from "@heroicons/react/24/solid";
import {
  isNavigationItemActive,
  type NavigationItem,
} from "@/data/navigation";

export interface DesktopDropdownProps {
  item: NavigationItem;
  pathname: string;
  isOpen: boolean;
  align?: "left" | "right";
  onOpen: () => void;
  onClose: () => void;
  onToggle: () => void;
}

export default function DesktopDropdown({
  item,
  pathname,
  isOpen,
  align = "left",
  onOpen,
  onClose,
  onToggle,
}: DesktopDropdownProps) {
  const [openNestedId, setOpenNestedId] = useState<string | null>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const nestedCloseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const nestedTriggerRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const isParentActive = isNavigationItemActive(item, pathname);
  const submenuId = `desktop-submenu-${item.id}`;

  const clearParentTimer = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const clearNestedTimer = () => {
    if (nestedCloseTimerRef.current) {
      clearTimeout(nestedCloseTimerRef.current);
      nestedCloseTimerRef.current = null;
    }
  };

  useEffect(() => {
    if (!isOpen) {
      setOpenNestedId(null);
    }
  }, [isOpen]);

  useEffect(() => {
    return () => {
      clearParentTimer();
      clearNestedTimer();
    };
  }, []);

  const handleParentMouseEnter = () => {
    clearParentTimer();
    onOpen();
  };

  const handleParentMouseLeave = () => {
    clearParentTimer();
    closeTimerRef.current = setTimeout(() => {
      setOpenNestedId(null);
      onClose();
    }, 150);
  };

  const handleNestedMouseEnter = (nestedId: string) => {
    clearParentTimer();
    clearNestedTimer();
    setOpenNestedId(nestedId);
  };

  const handleNestedMouseLeave = () => {
    clearNestedTimer();
    nestedCloseTimerRef.current = setTimeout(() => {
      setOpenNestedId(null);
    }, 150);
  };

  const handleParentKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      onOpen();
    } else if (e.key === "Escape" && isOpen) {
      e.preventDefault();
      setOpenNestedId(null);
      onClose();
      triggerRef.current?.focus();
    }
  };

  const handleNestedKeyDown = (
    e: KeyboardEvent<HTMLButtonElement>,
    nestedId: string
  ) => {
    if (e.key === "ArrowRight" || e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setOpenNestedId((prev) => (prev === nestedId ? null : nestedId));
    } else if (e.key === "ArrowLeft" || e.key === "Escape") {
      if (openNestedId === nestedId) {
        e.preventDefault();
        e.stopPropagation();
        setOpenNestedId(null);
        nestedTriggerRefs.current[nestedId]?.focus();
      }
    }
  };

  const handleNavigate = () => {
    clearParentTimer();
    clearNestedTimer();
    setOpenNestedId(null);
    onClose();
  };

  const panelAlignmentClass = align === "right" ? "right-0" : "left-0";
  const panelWidthClass =
    item.id === "storage" ? "w-80" : "w-64";

  return (
    <li
      className="relative"
      onMouseEnter={handleParentMouseEnter}
      onMouseLeave={handleParentMouseLeave}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) {
          setOpenNestedId(null);
          onClose();
        }
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        onClick={onToggle}
        onKeyDown={handleParentKeyDown}
        aria-expanded={isOpen}
        aria-haspopup="true"
        aria-controls={submenuId}
        className={`inline-flex items-center gap-0.5 rounded-md px-1.5 2xl:px-2.5 py-2 text-[11.5px] 2xl:text-[12.5px] font-bold uppercase tracking-[0.03em] 2xl:tracking-[0.05em] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F46B35] transition-colors cursor-pointer whitespace-nowrap ${
          isParentActive || isOpen
            ? "text-[#F46B35]"
            : "text-[#10243E] hover:text-[#F46B35]"
        }`}
      >
        <span>{item.label}</span>
        <ChevronDownIcon
          className={`h-3.5 w-3.5 transition-transform duration-150 ${
            isOpen ? "rotate-180 text-[#F46B35]" : ""
          }`}
          aria-hidden="true"
        />
      </button>

      {isOpen && item.children && (
        <div
          className={`absolute ${panelAlignmentClass} top-full pt-2 ${panelWidthClass} z-50`}
        >
          <ul
            id={submenuId}
            className="rounded-xl bg-white p-1.5 shadow-xl border border-[#E5E7EB]"
          >
            {item.children.map((child) => {
              if (child.children && child.children.length > 0) {
                const isNestedOpen = openNestedId === child.id;
                const isNestedActive = isNavigationItemActive(child, pathname);
                const nestedMenuId = `desktop-nested-${child.id}`;

                return (
                  <li
                    key={child.id}
                    className="relative"
                    onMouseEnter={() => handleNestedMouseEnter(child.id)}
                    onMouseLeave={handleNestedMouseLeave}
                  >
                    <button
                      ref={(el) => {
                        nestedTriggerRefs.current[child.id] = el;
                      }}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setOpenNestedId((prev) =>
                          prev === child.id ? null : child.id
                        );
                      }}
                      onKeyDown={(e) => handleNestedKeyDown(e, child.id)}
                      aria-expanded={isNestedOpen}
                      aria-haspopup="true"
                      aria-controls={nestedMenuId}
                      className={`flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-[13.5px] font-semibold text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F46B35] transition-colors cursor-pointer ${
                        isNestedActive || isNestedOpen
                          ? "bg-[#F5F7FA] text-[#F46B35]"
                          : "text-[#10243E] hover:bg-[#F5F7FA] hover:text-[#F46B35]"
                      }`}
                    >
                      <span>{child.label}</span>
                      <ChevronRightIcon
                        className={`h-3.5 w-3.5 shrink-0 transition-transform duration-150 ${
                          isNestedOpen
                            ? "translate-x-0.5 text-[#F46B35]"
                            : "text-[#64748B]"
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {isNestedOpen && (
                      <div
                        className="absolute bottom-0 left-full pl-1.5 w-64 z-50"
                        onKeyDown={(e) => {
                          if (e.key === "Escape") {
                            e.preventDefault();
                            e.stopPropagation();
                            setOpenNestedId(null);
                            nestedTriggerRefs.current[child.id]?.focus();
                          }
                        }}
                      >
                        <ul
                          id={nestedMenuId}
                          className="rounded-xl bg-white p-1.5 shadow-xl border border-[#E5E7EB]"
                        >
                          {child.children.map((nestedChild) => {
                            if (!nestedChild.href) return null;
                            const isLeafActive = pathname === nestedChild.href;

                            return (
                              <li key={nestedChild.id}>
                                <Link
                                  href={nestedChild.href}
                                  aria-current={
                                    isLeafActive ? "page" : undefined
                                  }
                                  onClick={handleNavigate}
                                  className={`block rounded-lg px-3 py-2 text-[13.5px] font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F46B35] transition-colors ${
                                    isLeafActive
                                      ? "bg-[#F5F7FA] text-[#F46B35]"
                                      : "text-[#10243E] hover:bg-[#F5F7FA] hover:text-[#F46B35]"
                                  }`}
                                >
                                  {nestedChild.label}
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    )}
                  </li>
                );
              }

              if (!child.href) return null;
              const isChildActive = pathname === child.href;

              return (
                <li key={child.id}>
                  <Link
                    href={child.href}
                    aria-current={isChildActive ? "page" : undefined}
                    onClick={handleNavigate}
                    className={`block rounded-lg px-3 py-2 text-[13.5px] font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F46B35] transition-colors ${
                      isChildActive
                        ? "bg-[#F5F7FA] text-[#F46B35]"
                        : "text-[#10243E] hover:bg-[#F5F7FA] hover:text-[#F46B35]"
                    }`}
                  >
                    {child.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </li>
  );
}
