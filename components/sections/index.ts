/**
 * Reusable Sales & SEO Section Catalog — ELA Moving Boston
 *
 * Organized around the 8 core decision-making & lead-generation purposes:
 * 1. Hero
 * 2. Trust & Credibility
 * 3. Services
 * 4. Why Choose Us & Moving Process
 * 5. Customer Reviews
 * 6. Conversion & Estimate Forms
 * 7. Service Areas & Internal Discovery
 * 8. FAQs
 */

// 1. Hero — Service positioning, Greater Boston location, value proposition & primary CTA
export {
  default as HeroBanner,
  default as HeroSection,
  DEFAULT_HERO_FEATURES,
  type HeroBannerProps,
  type HeroFeatureItem,
  type HeroAction,
} from "./HeroBanner";
export {
  default as SplitHeroBanner,
  type SplitHeroBannerProps,
  type SplitHeroChecklistItem,
} from "./SplitHeroBanner";
export {
  default as InnerPageHero,
  type InnerPageHeroProps,
  type BreadcrumbItem,
} from "./InnerPageHero";

// 2. Trust & Credibility — Licensing, insurance, ratings, experience & real crew proof
export {
  default as OverviewStats,
  type OverviewStatsProps,
  type OverviewImageConfig,
} from "./OverviewStats";
export {
  default as TrustBadges,
  default as TrustSection,
  type TrustBadgesProps,
} from "./TrustBadges";
export {
  default as AboutShowcase,
  type AboutShowcaseProps,
  type AboutShowcaseSlide,
} from "./AboutShowcase";
export {
  default as VideoShowcaseSection,
  type VideoShowcaseSectionProps,
} from "./VideoShowcaseSection";
export {
  default as VideoFacade,
  WatchVideoButton,
  type VideoFacadeProps,
  type WatchVideoButtonProps,
} from "./VideoFacade";

// 3. Services — Introduce moving services & link to dedicated service/quote paths
export {
  default as ServiceSection,
  default as ServicesSection,
  type ServiceSectionProps,
} from "./ServiceSection";
export {
  default as ServicesShowcase,
  type ServicesShowcaseProps,
} from "./ServicesShowcase";

// 4. Why Choose Us & Moving Process — Competitive advantages & how it works
export {
  default as WhyChooseUs,
  default as WhyChooseUsSection,
  type WhyChooseUsProps,
  type WhyChooseSecondaryCard,
} from "./WhyChooseUs";
export {
  default as ProcessSteps,
  type ProcessStepsProps,
} from "./ProcessSteps";

// 5. Customer Reviews — Verified customer feedback
export {
  default as Testimonials,
  default as TestimonialsSection,
  type TestimonialsProps,
} from "./Testimonials";
export {
  default as TestimonialSlider,
  type TestimonialSliderProps,
} from "./TestimonialSlider";

// 6. Conversion — Estimate forms, click-to-call & clear next steps
export {
  default as CTASection,
  type CTASectionProps,
  type CTAActionButton,
} from "./CTASection";
export {
  default as ContactSection,
  default as EstimateFormSection,
  type ContactSectionProps,
} from "./ContactSection";
export {
  default as EstimateForm,
  mapDefaultServiceToMoveSize,
  type EstimateFormProps,
  type EstimateFormValues,
} from "./EstimateForm";

// 7. Service Areas & Internal Discovery — Greater Boston coverage & related internal links
export {
  default as CoverageMapSection,
  type CoverageMapSectionProps,
} from "./CoverageMapSection";
export {
  default as GreaterBostonMap,
  GREATER_BOSTON_LOCATIONS,
  type GreaterBostonMapProps,
  type MapLocation,
} from "./GreaterBostonMap";
export {
  default as ServiceAreasGrid,
  default as ServiceAreasSection,
  type ServiceAreasGridProps,
} from "./ServiceAreasGrid";
export {
  default as RelatedLinksSection,
  type RelatedLinksSectionProps,
} from "./RelatedLinksSection";

// 8. FAQs — Answer genuine customer questions & remove objections
export {
  default as FAQSection,
  type FAQSectionProps,
} from "./FAQSection";
