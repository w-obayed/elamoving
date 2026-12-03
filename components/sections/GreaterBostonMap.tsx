import Link from "next/link";

export interface MapLocation {
  name: string;
  query: string;
  x: number;
  y: number;
  labelX: number;
  labelY: number;
  anchor?: "start" | "middle" | "end";
  isPrimary?: boolean;
}

export const GREATER_BOSTON_LOCATIONS: MapLocation[] = [
  {
    name: "Boston",
    query: "Boston, MA",
    x: 422,
    y: 220,
    labelX: 438,
    labelY: 224,
    anchor: "start",
    isPrimary: true,
  },
  {
    name: "Cambridge",
    query: "Cambridge, MA",
    x: 356,
    y: 192,
    labelX: 344,
    labelY: 196,
    anchor: "end",
  },
  {
    name: "Somerville",
    query: "Somerville, MA",
    x: 374,
    y: 152,
    labelX: 386,
    labelY: 155,
    anchor: "start",
  },
  {
    name: "Medford",
    query: "Medford, MA",
    x: 356,
    y: 102,
    labelX: 344,
    labelY: 106,
    anchor: "end",
  },
  {
    name: "Malden",
    query: "Malden, MA",
    x: 424,
    y: 96,
    labelX: 436,
    labelY: 100,
    anchor: "start",
  },
  {
    name: "Arlington",
    query: "Arlington, MA",
    x: 292,
    y: 126,
    labelX: 280,
    labelY: 130,
    anchor: "end",
  },
  {
    name: "Waltham",
    query: "Waltham, MA",
    x: 202,
    y: 178,
    labelX: 190,
    labelY: 182,
    anchor: "end",
  },
  {
    name: "Brookline",
    query: "Brookline, MA",
    x: 346,
    y: 248,
    labelX: 358,
    labelY: 252,
    anchor: "start",
  },
  {
    name: "Newton",
    query: "Newton, MA",
    x: 262,
    y: 240,
    labelX: 250,
    labelY: 244,
    anchor: "end",
  },
  {
    name: "Wellesley",
    query: "Wellesley, MA",
    x: 156,
    y: 288,
    labelX: 144,
    labelY: 292,
    anchor: "end",
  },
  {
    name: "Needham",
    query: "Needham, MA",
    x: 234,
    y: 318,
    labelX: 246,
    labelY: 322,
    anchor: "start",
  },
  {
    name: "Quincy",
    query: "Quincy, MA",
    x: 444,
    y: 326,
    labelX: 456,
    labelY: 330,
    anchor: "start",
  },
];

export interface GreaterBostonMapProps {
  locations?: MapLocation[];
  headerTitle?: string;
  regionLabel?: string;
  footerHint?: string;
}

export default function GreaterBostonMap({
  locations = GREATER_BOSTON_LOCATIONS,
  headerTitle = "Greater Boston Service Map",
  regionLabel = "Massachusetts • Metro Boston",
  footerHint = "Click any city for a quote",
}: GreaterBostonMapProps) {
  return (
    <figure className="relative w-full overflow-hidden rounded-2xl border border-[#E5E7EB] bg-[#F8FAFC] shadow-[0_12px_36px_rgba(16,36,62,0.06)]">
      {/* Subtle Top Map Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E7EB] bg-white px-4 sm:px-5 py-3">
        <div className="flex items-center gap-2">
          <span
            className="h-2.5 w-2.5 rounded-full bg-[#F46B35]"
            aria-hidden="true"
          />
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#10243E]">
            {headerTitle}
          </span>
        </div>
        <span className="text-xs font-medium text-[#64748B]">{regionLabel}</span>
      </div>

      {/* Interactive Geographic SVG Map (role="group" preserves accessible child links) */}
      <div className="relative aspect-[16/11] w-full bg-[#F5F7FA]">
        <svg
          viewBox="0 0 640 420"
          role="group"
          aria-labelledby="greater-boston-map-title"
          className="h-full w-full block"
        >
          <title id="greater-boston-map-title">
            Interactive service coverage map of Greater Boston, Massachusetts
            with links to request moving quotes for Boston, Cambridge,
            Somerville, Brookline, Newton, Quincy, Waltham, Medford, Malden,
            Arlington, Wellesley, and Needham
          </title>
          <defs>
            <radialGradient id="coverageGlow" cx="56%" cy="54%" r="48%">
              <stop offset="0%" stopColor="#F46B35" stopOpacity="0.14" />
              <stop offset="65%" stopColor="#F46B35" stopOpacity="0.05" />
              <stop offset="100%" stopColor="#F46B35" stopOpacity="0" />
            </radialGradient>
            <pattern
              id="subtleGrid"
              width="32"
              height="32"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 32 0 L 0 0 0 32"
                fill="none"
                stroke="#E2E8F0"
                strokeWidth="0.6"
                strokeOpacity="0.55"
              />
            </pattern>
          </defs>

          <rect width="640" height="420" fill="#F8FAFC" />
          <rect width="640" height="420" fill="url(#subtleGrid)" />

          {/* Decorative Cartographic Features */}
          <g aria-hidden="true">
            <path
              d="M 518 0 L 640 0 L 640 420 L 538 420 C 524 396, 514 374, 496 356 C 476 338, 476 318, 494 304 C 510 292, 492 274, 472 264 C 454 256, 448 242, 464 230 C 482 216, 466 196, 488 182 C 508 170, 518 148, 504 128 C 492 110, 504 82, 520 56 C 530 38, 524 18, 518 0 Z"
              fill="#E7F0F9"
            />
            <path
              d="M 518 0 C 524 18, 530 38, 520 56 C 504 82, 492 110, 504 128 C 518 148, 508 170, 488 182 C 466 196, 482 216, 464 230 C 448 242, 454 256, 472 264 C 492 274, 510 292, 494 304 C 476 318, 476 338, 496 356 C 514 374, 524 396, 538 420"
              fill="none"
              stroke="#CBD5E1"
              strokeWidth="1.5"
            />

            <ellipse
              cx="536"
              cy="246"
              rx="10"
              ry="5"
              fill="#F8FAFC"
              stroke="#CBD5E1"
              strokeWidth="1"
            />
            <ellipse
              cx="556"
              cy="272"
              rx="13"
              ry="6"
              fill="#F8FAFC"
              stroke="#CBD5E1"
              strokeWidth="1"
            />
            <ellipse
              cx="526"
              cy="288"
              rx="8"
              ry="4"
              fill="#F8FAFC"
              stroke="#CBD5E1"
              strokeWidth="1"
            />

            <path
              d="M 100 206 C 145 198, 178 192, 212 204 C 248 216, 286 206, 326 204 C 362 202, 392 204, 424 206 C 446 208, 462 212, 478 214"
              fill="none"
              stroke="#D6E6F5"
              strokeWidth="5.5"
              strokeLinecap="round"
            />
            <path
              d="M 284 96 C 324 114, 366 124, 412 146 C 446 162, 472 174, 494 182"
              fill="none"
              stroke="#D6E6F5"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              d="M 250 374 C 310 344, 364 316, 424 304 C 452 298, 476 296, 496 294"
              fill="none"
              stroke="#D6E6F5"
              strokeWidth="4"
              strokeLinecap="round"
            />

            <ellipse
              cx="326"
              cy="218"
              rx="212"
              ry="152"
              fill="url(#coverageGlow)"
              stroke="#F46B35"
              strokeOpacity="0.32"
              strokeWidth="1.5"
              strokeDasharray="6 6"
            />

            <path
              d="M 248 24 C 216 74, 186 128, 178 184 C 170 236, 184 294, 218 344 C 244 380, 286 402, 336 416"
              fill="none"
              stroke="#CBD5E1"
              strokeWidth="2.2"
            />
            <path
              d="M 332 14 C 350 72, 374 134, 404 192 C 424 232, 434 278, 448 340 C 456 374, 464 398, 472 418"
              fill="none"
              stroke="#CBD5E1"
              strokeWidth="2.4"
            />
            <path
              d="M 42 268 C 122 256, 206 244, 284 234 C 344 226, 390 222, 438 220"
              fill="none"
              stroke="#CBD5E1"
              strokeWidth="2.4"
            />
            <path
              d="M 88 78 C 168 100, 242 122, 314 156 C 348 172, 378 190, 412 212"
              fill="none"
              stroke="#DCE4EE"
              strokeWidth="1.8"
            />

            <g fontSize="9.5" fontWeight="700" fill="#64748B" textAnchor="middle">
              <rect
                x="163"
                y="218"
                width="28"
                height="16"
                rx="4"
                fill="#FFFFFF"
                stroke="#CBD5E1"
                strokeWidth="1"
              />
              <text x="177" y="229">I-95</text>

              <rect
                x="302"
                y="224"
                width="28"
                height="16"
                rx="4"
                fill="#FFFFFF"
                stroke="#CBD5E1"
                strokeWidth="1"
              />
              <text x="316" y="235">I-90</text>

              <rect
                x="414"
                y="266"
                width="28"
                height="16"
                rx="4"
                fill="#FFFFFF"
                stroke="#CBD5E1"
                strokeWidth="1"
              />
              <text x="428" y="277">I-93</text>
            </g>

            <text
              x="568"
              y="148"
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="600"
              letterSpacing="0.14em"
              fill="#64748B"
              opacity="0.75"
            >
              BOSTON
            </text>
            <text
              x="568"
              y="162"
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="600"
              letterSpacing="0.14em"
              fill="#64748B"
              opacity="0.75"
            >
              HARBOR
            </text>
          </g>

          {/* Interactive Service Area Pins */}
          {locations.map((loc) => (
            <Link
              key={loc.name}
              href={`/contact?from=${encodeURIComponent(loc.query)}`}
              aria-label={`Request a moving quote from ${loc.query}`}
              className="group cursor-pointer focus:outline-none"
            >
              {loc.isPrimary && (
                <>
                  <circle
                    cx={loc.x}
                    cy={loc.y}
                    r="18"
                    fill="#F46B35"
                    fillOpacity="0.14"
                  />
                  <circle
                    cx={loc.x}
                    cy={loc.y}
                    r="11"
                    fill="#F46B35"
                    fillOpacity="0.25"
                  />
                </>
              )}

              <circle
                cx={loc.x}
                cy={loc.y}
                r={loc.isPrimary ? 7 : 5}
                fill="#F46B35"
                stroke="#FFFFFF"
                strokeWidth="2.2"
                className="transition-transform duration-200 group-focus-visible:stroke-[#10243E] group-focus-visible:stroke-[3]"
              />

              <text
                x={loc.labelX}
                y={loc.labelY}
                textAnchor={loc.anchor ?? "start"}
                fontSize={loc.isPrimary ? "14" : "12"}
                fontWeight={loc.isPrimary ? "800" : "700"}
                fill="#10243E"
                stroke="#F8FAFC"
                strokeWidth="3.5"
                paintOrder="stroke"
                className="transition-colors duration-200 group-hover:fill-[#F46B35] group-focus-visible:fill-[#F46B35]"
              >
                {loc.name}
              </text>
            </Link>
          ))}
        </svg>
      </div>

      {/* Semantic Map Legend Caption */}
      <figcaption className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E5E7EB] bg-white px-5 py-3 text-xs text-[#64748B]">
        <div className="flex items-center gap-4">
          <span className="inline-flex items-center gap-1.5 font-semibold text-[#10243E]">
            <span
              className="h-2.5 w-2.5 rounded-full bg-[#F46B35]"
              aria-hidden="true"
            />
            <span>Active Service Areas</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span
              className="h-2.5 w-4 rounded-xs border border-dashed border-[#F46B35]/60 bg-[#F46B35]/10"
              aria-hidden="true"
            />
            <span>Greater Boston Coverage</span>
          </span>
        </div>
        <span className="font-medium text-[#10243E]">{footerHint}</span>
      </figcaption>
    </figure>
  );
}
