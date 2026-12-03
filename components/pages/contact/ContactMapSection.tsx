import { MapPinIcon } from "@heroicons/react/24/solid";
import { COMPANY_INFO, type HeadingTag } from "@/data/siteData";
import Container from "@/components/common/Container";
import { FadeUpReveal } from "@/components/common/MotionPrimitives";

export interface ContactMapSectionProps {
  headingTag?: HeadingTag;
  eyebrow?: string;
  title?: string;
  credentialsSummary?: string;
  mapSrc?: string;
  mapTitle?: string;
}

export default function ContactMapSection({
  headingTag: Heading = "h2",
  eyebrow = "Greater Boston Coverage",
  title = "Serving Boston & Surrounding Communities",
  credentialsSummary = `${COMPANY_INFO.address} • ${COMPANY_INFO.usdot} • ${COMPANY_INFO.mcNumber}`,
  mapSrc = "https://www.google.com/maps?q=Boston,+MA&output=embed",
  mapTitle = "ELA Moving Greater Boston, MA Service Area Map",
}: ContactMapSectionProps) {
  return (
    <section
      aria-labelledby="contact-coverage-heading"
      className="bg-white py-12 sm:py-16 border-t border-slate-100"
    >
      <Container>
        <FadeUpReveal>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-6">
            <div>
              {eyebrow && (
                <p className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.18em] text-[#F97316]">
                  <MapPinIcon className="h-4 w-4" aria-hidden="true" />
                  <span>{eyebrow}</span>
                </p>
              )}
              <Heading
                id="contact-coverage-heading"
                className="mt-1 text-2xl sm:text-3xl font-black uppercase tracking-tight text-[#0B2239]"
              >
                {title}
              </Heading>
            </div>
            {credentialsSummary && (
              <address className="not-italic text-sm text-slate-600 max-w-md">
                {credentialsSummary}
              </address>
            )}
          </div>

          <figure className="overflow-hidden rounded-2xl bg-[#F8FAFC] shadow-lg ring-1 ring-slate-200">
            <iframe
              title={mapTitle}
              src={mapSrc}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block w-full h-[280px] sm:h-[360px] lg:h-[400px] border-0"
            />
          </figure>
        </FadeUpReveal>
      </Container>
    </section>
  );
}
