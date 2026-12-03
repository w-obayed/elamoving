import Link from "next/link";

export interface BrandLogoProps {
  dark?: boolean;
}

export default function BrandLogo({ dark = false }: BrandLogoProps) {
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
