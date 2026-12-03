import Link from "next/link";
import {
  PhoneIcon,
  EnvelopeIcon,
  MapPinIcon,
  ClockIcon,
  ArrowUpRightIcon,
} from "@heroicons/react/24/solid";
import {
  COMPANY_INFO,
  FOOTER_QUICK_LINKS,
  FOOTER_SERVICES,
} from "@/data/siteData";
import BrandLogo from "./BrandLogo";
import Container from "./Container";
import ScrollToTopButton from "./ScrollToTopButton";

export interface FooterLinkItem {
  readonly label: string;
  readonly href: string;
}

export interface FooterProps {
  services?: readonly FooterLinkItem[];
  quickLinks?: readonly FooterLinkItem[];
  ctaLead?: string;
  ctaHighlight?: string;
  ctaSubline?: string;
  ctaButtonLabel?: string;
  ctaButtonHref?: string;
}

export default function Footer({
  services = FOOTER_SERVICES,
  quickLinks = FOOTER_QUICK_LINKS,
  ctaLead = "Ready For A",
  ctaHighlight = "Stress-Free Move?",
  ctaSubline = "Book Your Boston Crew Today",
  ctaButtonLabel = "Schedule Your Move",
  ctaButtonHref = "/contact",
}: FooterProps) {
  return (
    <footer className="relative bg-[#10243E] text-slate-300 border-t border-white/10 pb-20 lg:pb-0">
      {/* Top Horizontal Action Banner */}
      <div className="border-b border-white/10">
        <Container className="py-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-white leading-tight">
              {ctaLead}{" "}
              <span className="text-[#F46B35]">{ctaHighlight}</span>
              <span className="block text-white">{ctaSubline}</span>
            </h2>
          </div>

          <div className="flex flex-col xs:flex-row flex-wrap items-stretch xs:items-center gap-3">
            <a
              href={COMPANY_INFO.phoneHref}
              aria-label={`Call ELA Moving at ${COMPANY_INFO.phoneDisplay}`}
              className="inline-flex h-[50px] items-center justify-center gap-2 rounded-lg bg-white px-5 text-sm font-bold text-[#10243E] hover:bg-[#F5F7FA] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F46B35] transition-colors whitespace-nowrap"
            >
              <PhoneIcon
                className="h-4 w-4 text-[#F46B35]"
                aria-hidden="true"
              />
              <span>{COMPANY_INFO.phoneDisplay}</span>
            </a>
            <Link
              href={ctaButtonHref}
              className="inline-flex h-[50px] items-center justify-center gap-2 rounded-lg bg-[#F46B35] px-6 text-sm font-bold text-white hover:bg-[#E05A24] focus:outline-none focus-visible:ring-2 focus-visible:ring-white transition-colors whitespace-nowrap"
            >
              <span>{ctaButtonLabel}</span>
              <ArrowUpRightIcon className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Container>
      </div>

      {/* Main 4-Column Footer Grid */}
      <Container className="py-14 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Column 1: Company Information */}
          <div className="lg:col-span-4 space-y-5 lg:pr-6">
            <BrandLogo dark />
            <p className="text-sm leading-relaxed text-slate-300">
              ELA Moving provides dependable residential and commercial moving,
              packing, storage, and specialty relocation services across Greater
              Boston, MA and surrounding communities.
            </p>
            <ul
              aria-label="Social Media Links"
              className="flex items-center gap-3 pt-1"
            >
              <li>
                <a
                  href={COMPANY_INFO.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="ELA Moving on Facebook"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white hover:border-[#F46B35] hover:bg-[#F46B35] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F46B35] transition-colors"
                >
                  <svg
                    className="h-4 w-4 fill-current"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                  </svg>
                </a>
              </li>
              <li>
                <a
                  href={COMPANY_INFO.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="ELA Moving on Instagram"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white hover:border-[#F46B35] hover:bg-[#F46B35] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F46B35] transition-colors"
                >
                  <svg
                    className="h-4 w-4 fill-current"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>
              </li>
            </ul>
          </div>

          {/* Column 2: Moving Services Navigation */}
          <nav
            aria-labelledby="footer-services-heading"
            className="lg:col-span-3"
          >
            <h3
              id="footer-services-heading"
              className="text-xs font-bold uppercase tracking-[0.16em] text-white"
            >
              Moving Services
            </h3>
            <ul className="mt-5 space-y-2.5 text-sm">
              {services.map((service) => (
                <li key={service.label}>
                  <Link
                    href={service.href}
                    className="inline-block rounded text-slate-300 hover:text-[#F46B35] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F46B35] transition-colors"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Column 3: Quick Links Navigation */}
          <nav
            aria-labelledby="footer-quick-links-heading"
            className="lg:col-span-2"
          >
            <h3
              id="footer-quick-links-heading"
              className="text-xs font-bold uppercase tracking-[0.16em] text-white"
            >
              Quick Links
            </h3>
            <ul className="mt-5 space-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="inline-block rounded text-slate-300 hover:text-[#F46B35] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F46B35] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Column 4: Semantic Business Contact Information */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-white">
              Contact Information
            </h3>
            <address className="not-italic mt-5">
              <ul className="space-y-3.5 text-sm">
                <li>
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="inline-flex items-start gap-3 rounded text-white font-semibold hover:text-[#F46B35] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F46B35] transition-colors"
                  >
                    <PhoneIcon
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#F46B35]"
                      aria-hidden="true"
                    />
                    <span>{COMPANY_INFO.phoneDisplay}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={COMPANY_INFO.emailHref}
                    className="inline-flex items-start gap-3 rounded text-slate-300 hover:text-[#F46B35] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F46B35] transition-colors break-all"
                  >
                    <EnvelopeIcon
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#F46B35]"
                      aria-hidden="true"
                    />
                    <span>{COMPANY_INFO.email}</span>
                  </a>
                </li>
                <li className="flex items-start gap-3 text-slate-300">
                  <MapPinIcon
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#F46B35]"
                    aria-hidden="true"
                  />
                  <span>{COMPANY_INFO.address}</span>
                </li>
                <li className="flex items-start gap-3 text-slate-300">
                  <ClockIcon
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#F46B35]"
                    aria-hidden="true"
                  />
                  <time dateTime={COMPANY_INFO.hoursDateTime}>
                    {COMPANY_INFO.hours}
                  </time>
                </li>
              </ul>
            </address>
          </div>
        </div>
      </Container>

      {/* Bottom Legal & Licensing Bar + Scroll-to-Top */}
      <div className="border-t border-white/10 bg-[#0B192C]">
        <Container className="flex flex-col items-center justify-between gap-3 py-4 text-xs text-slate-400 sm:flex-row">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-3 gap-y-1">
            <small className="text-xs text-slate-400">
              &copy; {new Date().getFullYear()} {COMPANY_INFO.name}. All Rights
              Reserved.
            </small>
            <span className="hidden sm:inline text-white/20" aria-hidden="true">
              |
            </span>
            <span className="text-slate-300 font-medium">
              {COMPANY_INFO.usdot} &bull; {COMPANY_INFO.mcNumber}
            </span>
          </div>
          <nav
            aria-label="Legal Navigation"
            className="flex items-center gap-4"
          >
            <Link
              href="/contact"
              className="rounded hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F46B35] transition-colors"
            >
              Privacy Policy
            </Link>
            <span className="text-white/20" aria-hidden="true">
              |
            </span>
            <Link
              href="/contact"
              className="rounded hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F46B35] transition-colors"
            >
              Terms &amp; Conditions
            </Link>
            <ScrollToTopButton />
          </nav>
        </Container>
      </div>
    </footer>
  );
}
