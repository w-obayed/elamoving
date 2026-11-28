import Link from "next/link";
import {
  PhoneIcon,
  EnvelopeIcon,
  MapPinIcon,
} from "@heroicons/react/24/solid";
import {
  COMPANY_INFO,
  FOOTER_QUICK_LINKS,
  FOOTER_SERVICES,
} from "@/data/siteData";
import { BrandLogo } from "./Navbar";

export default function Footer() {
  return (
    <footer className="bg-[#0B2239] text-slate-300 border-t border-white/10 pb-20 lg:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Brand & Summary */}
          <div className="space-y-4">
            <BrandLogo dark />
            <p className="text-sm leading-relaxed text-slate-300">
              Professional residential and commercial moving services in Greater
              Boston, MA. Safe, reliable, efficient, and stress-free relocation
              solutions from start to finish.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={COMPANY_INFO.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="ELA Moving Facebook"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white hover:bg-[#F97316] transition-colors"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                </svg>
              </a>
              <a
                href={COMPANY_INFO.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="ELA Moving Instagram"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white hover:bg-[#F97316] transition-colors"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Our Services */}
          <div className="lg:border-l lg:border-white/10 lg:pl-8">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-white">
              Our Services
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              {FOOTER_SERVICES.map((service) => (
                <li key={service.label}>
                  <Link
                    href={service.href}
                    className="inline-flex items-center gap-2 text-slate-300 hover:text-[#F97316] transition-colors"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" aria-hidden="true" />
                    <span>{service.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Quick Links */}
          <div className="lg:border-l lg:border-white/10 lg:pl-8">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              {FOOTER_QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-2 text-slate-300 hover:text-[#F97316] transition-colors"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" aria-hidden="true" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Us */}
          <div className="lg:border-l lg:border-white/10 lg:pl-8">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-white">
              Contact Us
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm">
              <li>
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="flex items-start gap-2.5 text-white font-semibold hover:text-[#F97316] transition-colors"
                >
                  <PhoneIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#F97316]" aria-hidden="true" />
                  <span>{COMPANY_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={COMPANY_INFO.emailHref}
                  className="flex items-start gap-2.5 text-slate-300 hover:text-[#F97316] transition-colors"
                >
                  <EnvelopeIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#F97316]" aria-hidden="true" />
                  <span>{COMPANY_INFO.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-slate-300">
                <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#F97316]" aria-hidden="true" />
                <span>
                  Greater Boston, MA &amp; Surrounding Areas
                  <span className="block text-xs text-slate-400 mt-1">
                    {COMPANY_INFO.hours}
                  </span>
                </span>
              </li>
            </ul>
            <p className="mt-4 text-xs text-slate-400">
              {COMPANY_INFO.usdot} &bull; {COMPANY_INFO.mcNumber}
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="bg-[#F97316] text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-3 text-xs font-medium sm:flex-row sm:px-6 lg:px-8">
          <p>&copy; {new Date().getFullYear()} ELA Moving. All Rights Reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="/contact" className="hover:underline">
              Terms &amp; Conditions
            </Link>
            <span aria-hidden="true">|</span>
            <Link href="/contact" className="hover:underline">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
