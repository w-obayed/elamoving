import {
  HOME_EXECUTION_CTA_PROPS,
  HOME_FINAL_CTA_PROPS,
  HOME_JSON_LD,
} from "@/data/homeData";
import JsonLd from "@/components/common/JsonLd";
import {
  HeroBanner,
  OverviewStats,
  WhyChooseUs,
  ServiceSection,
  AboutShowcase,
  ProcessSteps,
  CTASection,
  TrustBadges,
  CoverageMapSection,
  VideoShowcaseSection,
  Testimonials,
  ServiceAreasGrid,
} from "@/components/sections";

export default function HomeSections() {
  return (
    <>
      <JsonLd data={HOME_JSON_LD} />

      {/* [1. Hero] Primary Value Proposition, Greater Boston Positioning & CTAs */}
      <HeroBanner />

      {/* [2. Trust & Credibility] Fleet/Crew Proof + Verified Rating & Coverage Metrics */}
      <OverviewStats />

      {/* [4. Why Choose Us] Core Competitive Advantages */}
      <WhyChooseUs />

      {/* [3. Services] Interactive Showcase of All 5 Moving Services (#services) */}
      <ServiceSection />

      {/* [2. Trust & Credibility] Local Expertise & USDOT / MC Licensing (#about) */}
      <AboutShowcase />

      {/* [4. Why Choose Us] 3-Step Moving Commitment & Process Standard */}
      <ProcessSteps />

      {/* [6. Conversion] Mid-Funnel Execution & Free Estimate CTA */}
      <CTASection {...HOME_EXECUTION_CTA_PROPS} />

      {/* [2. Trust & Credibility] BBB A+, Google 5.0, USDOT & Real Estate Partners */}
      <TrustBadges />

      {/* [7. Service Areas] Interactive Metro Boston Coverage Map */}
      <CoverageMapSection />

      {/* [2. Trust & Credibility] Boston Moving Crew Video Proof */}
      <VideoShowcaseSection />

      {/* [5. Customer Reviews] Verified Customer Testimonials (#reviews) */}
      <Testimonials />

      {/* [7. Service Areas] Greater Boston Communities Directory (#service-areas) */}
      <ServiceAreasGrid />

      {/* [6. Conversion] Bottom-of-Funnel Call Dispatch & Schedule CTA (#contact-section) */}
      <CTASection {...HOME_FINAL_CTA_PROPS} />
    </>
  );
}
