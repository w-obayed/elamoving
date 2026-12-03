import React from "react";

export interface SectionEyebrowProps {
  children: React.ReactNode;
  dark?: boolean;
  icon?: React.ReactNode;
  className?: string;
}

export default function SectionEyebrow({
  children,
  dark = false,
  icon,
  className = "",
}: SectionEyebrowProps) {
  const toneClasses = dark
    ? "border-[#F46B35]/60 bg-[#F46B35]/15 text-[#F46B35]"
    : "border-[#F46B35]/40 bg-[#F46B35]/8 text-[#F46B35]";

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.18em] ${toneClasses} ${className}`.trim()}
    >
      {icon ?? (
        <span
          className="h-1.5 w-1.5 rounded-full bg-[#F46B35]"
          aria-hidden="true"
        />
      )}
      <span>{children}</span>
    </span>
  );
}
