import { COMPANY_INFO } from "@/data/siteData";
import { buildAboutSubpageJsonLd } from "@/data/aboutData";
import JsonLd from "@/components/common/JsonLd";
import {
  InnerPageHero,
  OverviewStats,
  WhyChooseUs,
  AboutShowcase,
  ProcessSteps,
  TrustBadges,
  CTASection,
} from "@/components/sections";

export default function WhyChooseUsPageSections() {
  const jsonLd = buildAboutSubpageJsonLd(
    "Why Choose ELA Moving Boston",
    "/about/why-choose-us",
    "Discover why Greater Boston families and businesses trust ELA Moving for residential, commercial, packing, and storage services."
  );

  return (
    <>
      <JsonLd data={jsonLd} />

      <InnerPageHero
        headingTag="h1"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About Us", href: "/#about" },
          { label: "WHY CHOOSE US" },
        ]}
        title="Why Choose"
        highlightedTitle="ELA Moving Boston"
        description="Locally rooted in Greater Boston, licensed & insured (USDOT #3948120 • MC #1482910), and backed by 100+ verified 5.0-star customer reviews."
      />

      <OverviewStats />

      <WhyChooseUs />

      <AboutShowcase ctaLabel="Request a Free Estimate" ctaHref="/contact/get-a-free-estimate" />

      <ProcessSteps />

      <TrustBadges />

      <CTASection
        align="center"
        overlayStyle="gradient"
        eyebrow="Ready When You Are"
        title="Experience Moving"
        highlightedTitle="Done Right"
        description="Speak directly with our Greater Boston moving coordinators or request your transparent estimate online."
        backgroundImage={{
          src: "/images/hero-boston-truck.jpg",
          alt: "ELA Moving Boston truck parked on a Greater Boston street",
        }}
        primaryAction={{
          label: `Call Now • ${COMPANY_INFO.phoneDisplay}`,
          href: COMPANY_INFO.phoneHref,
          variant: "primary",
          icon: "phone",
        }}
        secondaryAction={{
          label: "Get a Free Estimate",
          href: "/contact/get-a-free-estimate",
          variant: "light",
          icon: "arrow",
        }}
      />
    </>
  );
}
