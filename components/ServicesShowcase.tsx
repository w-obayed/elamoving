"use client";

import React, { useState } from "react";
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
} from "@heroicons/react/24/outline";
import type { MovingService } from "@/data/siteData";

interface ServicesShowcaseProps {
  services: MovingService[];
}

function ServiceIcon({
  slug,
  active,
}: {
  slug: string;
  active: boolean;
}) {
  const cls = `h-5 w-5 transition-colors duration-200 ${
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

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
      {/* Left Column: Large Chamfered Preview Photo with Inset Caption */}
      <div className="lg:col-span-5 flex flex-col">
        <div className="relative flex-1 min-h-[300px] sm:min-h-[380px] lg:min-h-full w-full overflow-hidden rounded-2xl chamfer-tr bg-[#10243E] shadow-xl">
          <AnimatePresence mode="wait">
            <motion.div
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
                sizes="(max-width: 1024px) 100vw, 520px"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#10243E]/90 via-[#10243E]/25 to-transparent" />
            </motion.div>
          </AnimatePresence>

          {/* Inset Bottom Caption Bar */}
          <div className="absolute inset-x-0 bottom-0 z-10 p-6 sm:p-7 text-white">
            <span className="inline-block rounded-full bg-[#F46B35] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-white">
              0{activeIdx + 1} / 0{services.length}
            </span>
            <h3 className="mt-3 text-xl sm:text-2xl font-extrabold text-white">
              {activeService.title}
            </h3>
            <p className="mt-1.5 text-sm text-slate-200 leading-relaxed max-w-md">
              {activeService.shortDescription}
            </p>
            <Link
              href={activeService.href}
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#F46B35] hover:text-white transition-colors"
            >
              <span>Request {activeService.title} Quote</span>
              <ArrowUpRightIcon className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      {/* Right Column: 5 Stacked Chamfered Horizontal Service Bars (Loginet Interactive Showcase) */}
      <div className="lg:col-span-7 flex flex-col justify-between gap-3.5">
        {services.map((service, idx) => {
          const isActive = idx === activeIdx;
          return (
            <div
              key={service.id}
              onMouseEnter={() => setActiveIdx(idx)}
              onClick={() => setActiveIdx(idx)}
              className={`group relative chamfer-br rounded-xl p-4 sm:p-5 transition-all duration-250 cursor-pointer border ${
                isActive
                  ? "bg-[#F46B35] text-white border-[#F46B35] shadow-lg shadow-[#F46B35]/20"
                  : "bg-[#F5F7FA] text-[#10243E] border-[#E5E7EB] hover:border-[#F46B35]/50 hover:bg-white"
              }`}
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-start sm:items-center gap-4 min-w-0">
                  {/* Dark Navy Rounded-Square Icon Tile */}
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-colors duration-200 ${
                      isActive ? "bg-[#10243E]" : "bg-white border border-[#E5E7EB]"
                    }`}
                  >
                    <ServiceIcon slug={service.slug} active={isActive} />
                  </div>

                  {/* Title & Concise Summary */}
                  <div className="min-w-0">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`text-xs font-extrabold tabular-nums ${
                          isActive ? "text-white/80" : "text-[#F46B35]"
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <h3
                        className={`text-base sm:text-lg font-extrabold truncate ${
                          isActive ? "text-white" : "text-[#10243E]"
                        }`}
                      >
                        {service.title}
                      </h3>
                    </div>
                    <p
                      className={`mt-1 text-xs sm:text-sm leading-snug line-clamp-2 ${
                        isActive ? "text-white/90" : "text-[#64748B]"
                      }`}
                    >
                      {service.shortDescription}
                    </p>
                  </div>
                </div>

                {/* Circular White Diagonal-Arrow Link Button */}
                <Link
                  href={service.href}
                  aria-label={`Learn more about ${service.title}`}
                  onClick={(e) => e.stopPropagation()}
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-all duration-200 ${
                    isActive
                      ? "bg-white text-[#10243E] hover:scale-105"
                      : "bg-[#10243E] text-white group-hover:bg-[#F46B35]"
                  }`}
                >
                  <ArrowUpRightIcon className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
