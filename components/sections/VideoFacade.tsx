"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { PlayIcon } from "@heroicons/react/24/solid";
import { COMPANY_INFO } from "@/data/siteData";

export interface VideoFacadeProps {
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
    <figure className="relative aspect-video w-full overflow-hidden rounded-xl bg-[#10243E] shadow-lg border border-[#E5E7EB]">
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
          className="group relative block h-full w-full cursor-pointer text-left focus:outline-none focus-visible:ring-4 focus-visible:ring-[#F46B35]"
        >
          <Image
            src={thumbnailSrc}
            alt={thumbnailAlt}
            title={thumbnailTitle}
            fill
            sizes="(max-width: 1024px) 100vw, 720px"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#10243E]/70 via-[#10243E]/20 to-[#10243E]/30"
          />

          {/* Center Custom Play Button */}
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full bg-[#F46B35] text-white shadow-2xl ring-8 ring-white/25 transition-transform duration-200 group-hover:scale-110">
              <PlayIcon
                className="h-7 w-7 sm:h-8 sm:w-8 translate-x-0.5"
                aria-hidden="true"
              />
            </span>
          </div>

          {/* Bottom Caption */}
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2">
            <span className="truncate rounded-md bg-[#10243E]/80 backdrop-blur-xs px-3 py-1.5 text-xs font-semibold text-white">
              {videoTitle}
            </span>
          </div>
        </button>
      )}
    </figure>
  );
}

export interface WatchVideoButtonProps {
  label?: string;
}

export function WatchVideoButton({
  label = "Watch Our Video",
}: WatchVideoButtonProps) {
  const triggerPlay = () => {
    window.dispatchEvent(new CustomEvent("ela-play-video"));
  };

  return (
    <button
      type="button"
      onClick={triggerPlay}
      className="inline-flex h-[50px] items-center justify-center gap-2 rounded-lg bg-[#F46B35] px-6 text-[15px] font-semibold text-white shadow-sm hover:bg-[#E05A24] focus:outline-none focus-visible:ring-2 focus-visible:ring-white active:scale-[0.98] transition-all cursor-pointer"
    >
      <PlayIcon className="h-4 w-4" aria-hidden="true" />
      <span>{label}</span>
    </button>
  );
}
