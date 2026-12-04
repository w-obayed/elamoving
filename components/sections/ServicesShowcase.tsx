"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRightIcon } from "@heroicons/react/24/solid";
import {
  HomeIcon,
  BuildingOffice2Icon,
  CubeIcon,
  ArchiveBoxIcon,
  MusicalNoteIcon,
} from "@heroicons/react/24/solid";
import type { MovingService } from "@/data/siteData";

export interface ServicesShowcaseProps {
  services: MovingService[];
}

function ServiceIcon({ slug, active }: { slug: string; active: boolean }) {
  const cls = `h-8 w-8 sm:h-9 sm:w-9 transition-colors duration-200 ${
    active ? "text-white" : "text-[#F46B35]"
  }`;
  switch (slug) {
    case "residential-moving":
      return <HomeIcon className={cls} aria-hidden="true" />;
    case "commercial-moving":
      return <BuildingOffice2Icon className={cls} aria-hidden="true" />;
    case "packing-services":
      return <CubeIcon className={cls} aria-hidden="true" />;
    case "storage-services":
      return <ArchiveBoxIcon className={cls} aria-hidden="true" />;
    default:
      return <MusicalNoteIcon className={cls} aria-hidden="true" />;
  }
}

export default function ServicesShowcase({ services }: ServicesShowcaseProps) {
  const shouldReduceMotion = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);
  const activeService = services[activeIdx];

  if (!activeService) return null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-stretch">
      {/* Left Column: Active Service Preview Article */}
      <div className="flex flex-col">
        <article
          aria-live="polite"
          className="relative flex-1 min-h-[320px] sm:min-h-[400px] lg:min-h-full w-full overflow-hidden rounded-2xl chamfer-tr bg-[#10243E] shadow-xl"
        >
          <AnimatePresence mode="wait">
            <motion.figure
              key={activeService.id}
              initial={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 0, scale: 1.04 }
              }
              animate={{ opacity: 1, scale: 1 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              <Image
                src={activeService.image}
                alt={activeService.imageAlt}
                title={activeService.imageTitle}
                fill
                sizes="(max-width: 1024px) 100vw, 760px"
                className="object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#10243E]/90 via-[#10243E]/25 to-transparent"
              />
            </motion.figure>
          </AnimatePresence>

          {/* Inset Bottom Caption Bar */}
          <div className="absolute inset-x-0 bottom-0 z-10 p-6 sm:p-8 lg:p-10 text-white">
            <span className="inline-block rounded-full bg-[#F46B35] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-white">
              0{activeIdx + 1} / 0{services.length}
            </span>
            <h3 className="mt-3.5 text-xl sm:text-2xl lg:text-[28px] font-extrabold leading-tight text-white">
              {activeService.title}
            </h3>
            <p className="mt-2 text-sm sm:text-base text-slate-200 leading-relaxed max-w-lg">
              {activeService.shortDescription}
            </p>
            <Link
              href={activeService.href}
              className="mt-4 inline-flex items-center gap-1.5 rounded text-sm sm:text-[15px] font-bold text-[#F46B35] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white transition-colors"
            >
              <span>Request {activeService.title} Quote</span>
              <ArrowUpRightIcon className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </article>
      </div>

      {/* Right Column: Semantic List of Service Cards with Accessible Preview Selector + Quote Link */}
      <ul className="flex flex-col justify-between gap-4 lg:gap-5">
        {services.map((service, idx) => {
          const isActive = idx === activeIdx;
          return (
            <li key={service.id}>
              <article
                onMouseEnter={() => setActiveIdx(idx)}
                className={`group relative chamfer-br rounded-xl p-3 sm:p-4 lg:p-5 transition-all duration-250 border ${
                  isActive
                    ? "bg-[#F46B35] text-white border-[#F46B35] shadow-lg shadow-[#F46B35]/20"
                    : "bg-[#F5F7FA] text-[#10243E] border-[#E5E7EB] hover:border-[#F46B35]/50 hover:bg-white"
                }`}
              >
                <div className="flex items-center justify-between gap-4 sm:gap-5">
                  <button
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveIdx(idx)}
                    onFocus={() => setActiveIdx(idx)}
                    className="flex flex-1 items-start sm:items-center gap-4 sm:gap-5 min-w-0 text-left rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#10243E] cursor-pointer"
                  >
                    <div
                      className={`flex h-14 w-14 sm:h-16 sm:w-16 shrink-0 items-center justify-center rounded-xl transition-colors duration-200 ${
                        isActive
                          ? "bg-[#10243E]"
                          : "bg-white border border-[#E5E7EB]"
                      }`}
                    >
                      <ServiceIcon slug={service.slug} active={isActive} />
                    </div>

                    <div className="min-w-0 space-y-1.5">
                      <div className="flex items-baseline gap-2.5">
                        <span
                          aria-hidden="true"
                          className={`text-xs sm:text-sm font-extrabold tabular-nums ${
                            isActive ? "text-white/85" : "text-[#F46B35]"
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        <h3
                          className={`text-xl sm:text-2xl lg:text-[30px] xl:text-[32px] font-extrabold leading-[1.15] tracking-tight ${
                            isActive ? "text-white" : "text-[#10243E]"
                          }`}
                        >
                          {service.title}
                        </h3>
                      </div>
                      <p
                        className={`text-sm sm:text-base xl:text-[17px] leading-relaxed ${
                          isActive ? "text-white/95" : "text-[#64748B]"
                        }`}
                      >
                        {service.shortDescription}
                      </p>
                    </div>
                  </button>

                  <Link
                    href={service.href}
                    aria-label={`Request a ${service.title} quote`}
                    className={`flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-full transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#10243E] ${
                      isActive
                        ? "bg-white text-[#10243E] hover:scale-105"
                        : "bg-[#10243E] text-white group-hover:bg-[#F46B35]"
                    }`}
                  >
                    <ArrowUpRightIcon
                      className="h-4 w-4 sm:h-5 sm:w-5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </article>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
