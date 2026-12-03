import { InformationCircleIcon, PhoneIcon } from "@heroicons/react/24/solid";
import { COMPANY_INFO } from "@/data/siteData";

export interface PlaceholderNoticeConfig {
  title: string;
  description: string;
  pendingItems?: string[];
}

export interface VerifiedPlaceholderNoteProps extends PlaceholderNoticeConfig {
  className?: string;
}

/**
 * Clearly identified content placeholder used wherever specific business details
 * (such as exact office street numbers, rate tables, container dimensions, or policy schedules)
 * have not yet been published, avoiding fabricated claims while keeping a clear inquiry path.
 */
export default function VerifiedPlaceholderNote({
  title,
  description,
  pendingItems = [],
  className = "",
}: VerifiedPlaceholderNoteProps) {
  return (
    <aside
      aria-label={title}
      className={`rounded-2xl border border-dashed border-[#F46B35]/55 bg-[#F5F7FA] p-5 sm:p-6 ${className}`.trim()}
    >
      <div className="flex items-start gap-3.5">
        <InformationCircleIcon
          className="mt-0.5 h-6 w-6 shrink-0 text-[#F46B35]"
          aria-hidden="true"
        />
        <div className="space-y-2.5 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-block rounded-full bg-[#10243E] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.14em] text-white">
              Content Placeholder
            </span>
            <strong className="text-sm sm:text-base font-extrabold text-[#10243E]">
              {title}
            </strong>
          </div>

          <p className="text-sm leading-relaxed text-[#64748B]">{description}</p>

          {pendingItems.length > 0 && (
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-1 text-xs sm:text-sm font-medium text-[#10243E]">
              {pendingItems.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#F46B35]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}

          <p className="pt-1 text-xs sm:text-sm text-[#64748B]">
            For immediate confirmation from our dispatch coordinators, call{" "}
            <a
              href={COMPANY_INFO.phoneHref}
              className="inline-flex items-center gap-1 font-bold text-[#10243E] hover:text-[#F46B35] transition-colors"
            >
              <PhoneIcon
                className="h-3.5 w-3.5 text-[#F46B35]"
                aria-hidden="true"
              />
              <span>{COMPANY_INFO.phoneDisplay}</span>
            </a>{" "}
            or email{" "}
            <a
              href={COMPANY_INFO.emailHref}
              className="font-semibold text-[#10243E] hover:text-[#F46B35] transition-colors"
            >
              {COMPANY_INFO.email}
            </a>
            .
          </p>
        </div>
      </div>
    </aside>
  );
}
