import type { HeadingTag } from "@/data/siteData";
import Container from "@/components/common/Container";
import SectionEyebrow from "@/components/common/SectionEyebrow";
import {
  SlideInReveal,
  TactileScale,
} from "@/components/common/MotionPrimitives";
import VideoFacade, { WatchVideoButton } from "./VideoFacade";

export interface VideoShowcaseSectionProps {
  id?: string;
  headingTag?: HeadingTag;
  eyebrow?: string;
  title?: string;
  highlightedTitle?: string;
  description?: string;
  videoId?: string;
  thumbnailSrc?: string;
  thumbnailAlt?: string;
  thumbnailTitle?: string;
  videoTitle?: string;
  ctaLabel?: string;
}

export default function VideoShowcaseSection({
  id,
  headingTag: Heading = "h2",
  eyebrow = "See Us In Action",
  title = "See ELA Moving",
  highlightedTitle = "in Action",
  description = "Watch how our Boston moving crew handles real residential and commercial relocations with care, efficiency, and a customer-first approach.",
  videoId,
  thumbnailSrc = "/images/hero-boston-truck.jpg",
  thumbnailAlt = "ELA Moving Greater Boston truck and crew video preview",
  thumbnailTitle = "Watch ELA Moving Boston in Action",
  videoTitle,
  ctaLabel = "Watch Our Video",
}: VideoShowcaseSectionProps) {
  const headingId = id ? `${id}-heading` : "video-showcase-heading";

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="bg-[#10243E] text-white"
    >
      <Container className="py-14 md:py-20 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <SlideInReveal direction="left" className="lg:col-span-7">
            <VideoFacade
              videoId={videoId}
              thumbnailSrc={thumbnailSrc}
              thumbnailAlt={thumbnailAlt}
              thumbnailTitle={thumbnailTitle}
              videoTitle={videoTitle}
            />
          </SlideInReveal>

          <SlideInReveal
            direction="right"
            delay={0.08}
            className="lg:col-span-5 space-y-5"
          >
            <div>
              {eyebrow && <SectionEyebrow dark>{eyebrow}</SectionEyebrow>}
              <Heading
                id={headingId}
                className="heading-section mt-4 font-extrabold uppercase text-white"
              >
                {title}{" "}
                {highlightedTitle && (
                  <span className="text-[#F46B35]">{highlightedTitle}</span>
                )}
              </Heading>
            </div>
            <p className="text-base sm:text-[17px] leading-relaxed text-slate-300">
              {description}
            </p>
            <div className="pt-2">
              <TactileScale className="inline-block">
                <WatchVideoButton label={ctaLabel} />
              </TactileScale>
            </div>
          </SlideInReveal>
        </div>
      </Container>
    </section>
  );
}
