"use client";

import React from "react";
import { ChevronUpIcon } from "@heroicons/react/24/solid";

export default function ScrollToTopButton() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Scroll back to top"
      className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#F46B35] text-white shadow-md hover:bg-[#E05A24] focus:outline-none focus-visible:ring-2 focus-visible:ring-white transition-colors cursor-pointer"
    >
      <ChevronUpIcon className="h-5 w-5" aria-hidden="true" />
    </button>
  );
}
