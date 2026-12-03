import {
  COMPREHENSIVE_FAQ_GROUPS,
  buildResourcePageJsonLd,
} from "@/data/resourcesData";
import JsonLd from "@/components/common/JsonLd";
import {
  InnerPageHero,
  FAQSection,
  ContactSection,
} from "@/components/sections";

export default function FAQPageSections() {
  const allFaqItems = COMPREHENSIVE_FAQ_GROUPS.flatMap((group) => group.items);
  const pageJsonLd = buildResourcePageJsonLd(
    "Moving Frequently Asked Questions",
    "/resources/faq",
    "Answers to common questions about Greater Boston moving estimates, licensing, building COIs, packing, and storage."
  );

  const faqSchema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: allFaqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <JsonLd data={pageJsonLd} />
      <JsonLd data={faqSchema} />

      <InnerPageHero
        headingTag="h1"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Resources", href: "/resources/moving-day-checklist" },
          { label: "FAQ" },
        ]}
        title="Frequently Asked"
        highlightedTitle="Moving Questions"
        description="Straightforward answers on scheduling, estimates, Boston permits, building Certificates of Insurance (COI), packing, and climate-controlled storage."
      />

      {COMPREHENSIVE_FAQ_GROUPS.map((group, idx) => (
        <FAQSection
          key={group.id}
          id={group.id}
          eyebrow={group.eyebrow}
          title={group.title}
          highlightedTitle={group.highlightedTitle}
          items={group.items}
          backgroundVariant={idx % 2 === 1 ? "light" : "white"}
        />
      ))}

      <ContactSection
        eyebrow="Still Have a Question?"
        title="Ask Our Boston Dispatch Team"
        description="Share your move details or ask about building rules, specialty items, or scheduling availability below."
      />
    </>
  );
}
