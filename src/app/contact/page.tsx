import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRightIcon, MapPinIcon } from "@heroicons/react/24/solid";
import { COMPANY_INFO, SERVICE_AREAS } from "@/data/siteData";
import ContactSection from "@/components/ContactSection";
import { FadeUpReveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Contact ELA Moving Boston | Get a Free Moving Quote | 781-ELA-2203",
  description:
    "Contact ELA Moving Boston for a fast, free moving estimate in Greater Boston, MA. Call 781-ELA-2203 or submit our online moving inquiry form for residential, commercial, packing, and storage services.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact ELA Moving Boston | Get a Free Moving Quote | 781-ELA-2203",
    description:
      "Request a free, no-obligation moving quote from Boston's trusted licensed & insured movers. Call 781-ELA-2203 today.",
    url: `${COMPANY_INFO.siteUrl}/contact`,
  },
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string; from?: string }>;
}) {
  const params = await searchParams;
  const defaultService = params?.service;
  const defaultFrom = params?.from;

  const contactJsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact ELA Moving Boston",
    url: `${COMPANY_INFO.siteUrl}/contact`,
    description:
      "Request a free residential or commercial moving estimate in Greater Boston, MA from ELA Moving.",
    mainEntity: {
      "@type": "MovingCompany",
      name: COMPANY_INFO.name,
      telephone: COMPANY_INFO.phoneRaw,
      email: COMPANY_INFO.email,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Boston",
        addressRegion: "MA",
        postalCode: "02116",
        addressCountry: "US",
      },
      areaServed: SERVICE_AREAS,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }}
      />

      {/* Dark Navy Page Header Banner */}
      <section className="bg-[#0B2239] text-white py-12 sm:py-16 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex items-center gap-1.5 text-xs font-semibold text-slate-300"
          >
            <Link href="/" className="hover:text-[#F97316] transition-colors">
              Home
            </Link>
            <ChevronRightIcon
              className="h-3.5 w-3.5 text-slate-500"
              aria-hidden="true"
            />
            <span className="text-[#F97316]">Contact</span>
          </nav>

          <div className="max-w-3xl">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-white">
              Contact ELA Moving Boston
            </h1>
            <p className="mt-3 text-base sm:text-lg leading-relaxed text-slate-300">
              Ready for a smooth, stress-free move in Greater Boston? Call our
              local dispatch team at{" "}
              <a
                href={COMPANY_INFO.phoneHref}
                className="font-bold text-[#F97316] hover:underline"
              >
                {COMPANY_INFO.phoneDisplay}
              </a>{" "}
              or complete the form below for a transparent, no-obligation quote.
            </p>
          </div>
        </div>
      </section>

      {/* Reusable High-Converting Contact Section */}
      <ContactSection
        defaultService={defaultService}
        defaultFrom={defaultFrom}
      />

      {/* Greater Boston Service Area Google Map Embed */}
      <section className="bg-white py-12 sm:py-16 border-t border-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeUpReveal>
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-6">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.18em] text-[#F97316]">
                  <MapPinIcon className="h-4 w-4" aria-hidden="true" />
                  <span>Greater Boston Coverage</span>
                </div>
                <h2 className="mt-1 text-2xl sm:text-3xl font-black uppercase tracking-tight text-[#0B2239]">
                  Serving Boston &amp; Surrounding Communities
                </h2>
              </div>
              <p className="text-sm text-slate-600 max-w-md">
                {COMPANY_INFO.address} &bull; {COMPANY_INFO.usdot} &bull;{" "}
                {COMPANY_INFO.mcNumber}
              </p>
            </div>

            <div className="overflow-hidden rounded-2xl bg-[#F8FAFC] shadow-lg ring-1 ring-slate-200">
              <iframe
                title="ELA Moving Greater Boston, MA Service Area Map"
                src="https://www.google.com/maps?q=Boston,+MA&output=embed"
                width="100%"
                height="380"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block w-full border-0"
              />
            </div>
          </FadeUpReveal>
        </div>
      </section>
    </>
  );
}
