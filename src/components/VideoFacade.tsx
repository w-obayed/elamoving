"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { PlayIcon } from "@heroicons/react/24/solid";
import { COMPANY_INFO } from "@/data/siteData";

interface VideoFacadeProps {
  videoId?: string;
  thumbnailSrc: string;
  thumbnailAlt: string;
  thumbnailTitle: string;
  videoTitle?: string;
}

export default function VideoFacade({
  videoId = COMPANY_INFO.youtubeVideoId,
  thumbnailSrc,
  thumbnailAlt,
  thumbnailTitle,
  videoTitle = "ELA Moving – Our Moving Services in Greater Boston",
}: VideoFacadeProps) {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const handlePlayEvent = () => setIsLoaded(true);
    window.addEventListener("ela-play-video", handlePlayEvent);
    return () => window.removeEventListener("ela-play-video", handlePlayEvent);
  }, []);

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-[#0B2239] shadow-2xl ring-2 ring-white/20">
      {isLoaded ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
          title={videoTitle}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setIsLoaded(true)}
          aria-label={`Play video: ${videoTitle}`}
          className="group relative block h-full w-full cursor-pointer text-left focus:outline-none focus-visible:ring-4 focus-visible:ring-white"
        >
          <Image
            src={thumbnailSrc}
            alt={thumbnailAlt}
            title={thumbnailTitle}
            fill
            sizes="(max-width: 1024px) 100vw, 560px"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/45" />

          {/* Top YouTube-style Title Bar */}
          <div className="absolute left-3 right-3 top-3 flex items-center gap-2.5">
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0B2239] text-[10px] font-black text-[#F97316] ring-1 ring-white/30">
              ELA
            </span>
            <span className="truncate text-xs sm:text-sm font-semibold text-white drop-shadow">
              {videoTitle}
            </span>
          </div>

          {/* Center Red Play Button */}
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="flex h-14 w-20 items-center justify-center rounded-2xl bg-[#FF0000] text-white shadow-xl transition-transform duration-200 group-hover:scale-110">
              <PlayIcon className="h-7 w-7 translate-x-0.5" aria-hidden="true" />
            </span>
          </div>

          {/* Bottom-left Watch on YouTube Badge */}
          <div className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded bg-black/80 px-2.5 py-1 text-[11px] font-semibold text-white">
            <span>Watch on</span>
            <span className="font-extrabold tracking-tight">YouTube</span>
          </div>
        </button>
      )}
    </div>
  );
}

export function WatchVideoButton() {
  const triggerPlay = () => {
    window.dispatchEvent(new CustomEvent("ela-play-video"));
  };

  return (
    <button
      type="button"
      onClick={triggerPlay}
      className="inline-flex items-center gap-2 rounded-md bg-white px-6 py-3 text-sm font-extrabold text-[#F97316] shadow-md hover:bg-slate-50 active:scale-[0.98] transition-all cursor-pointer"
    >
      <span>Watch the Video</span>
      <PlayIcon className="h-4 w-4" aria-hidden="true" />
    </button>
  );
}
