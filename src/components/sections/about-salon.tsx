import Link from "next/link";
import { images } from "@/lib/images";
import { copy } from "@/data/copy";
import { FadeIn } from "@/components/motion/fade-in";
import { AboutStoryBody } from "@/components/business/about-story-body";
import { FounderQuoteCompact } from "@/components/business/founder-quote-compact";
import { EditorialImage } from "@/components/ui/editorial-image";
import {
  PageContainer,
  Section,
  SectionIntro,
} from "@/components/layout/section";

export function AboutSalonSection({ full }: { full?: boolean }) {
  const content = full ? copy.about.story : copy.home.about;

  return (
    <Section theme="light" id={full ? "story" : "about"}>
      <PageContainer>
        <div className="grid md:grid-cols-12 gap-8 md:gap-16 items-start">
          <FadeIn className="md:col-span-5 order-2 md:order-1">
            <div className="editorial-frame max-w-md mx-auto md:max-w-none">
              <EditorialImage
                src={full ? images.salonInterior : images.salonDetail}
                alt="Luxe Studio salon interior, Jubilee Hills"
                aspect="16/9"
                className="md:aspect-[5/4]"
                sizes="(max-width:768px) 100vw, 38vw"
              />
            </div>
          </FadeIn>
          <FadeIn delay={0.12} className="md:col-span-7 order-1 md:order-2">
            <SectionIntro
              overline={full ? "Our Story" : content.overline}
              title={content.title}
              className="mb-4 md:mb-6"
            />
            {full && "paragraphs" in content ? (
              <>
                <AboutStoryBody paragraphs={content.paragraphs} />
                <FounderQuoteCompact image={images.founder} />
              </>
            ) : (
              <p className="text-warm-700 type-body-lg mb-6 md:mb-8 max-w-lg leading-relaxed text-sm md:text-base">
                {"body" in content ? content.body : ""}
              </p>
            )}
            {!full && (
              <Link href="/about" className="link-luxury">
                {copy.home.about.link}
              </Link>
            )}
            {full && (
              <Link href="#team" className="link-luxury mt-6 inline-block">
                {copy.about.story.link}
              </Link>
            )}
          </FadeIn>
        </div>
      </PageContainer>
    </Section>
  );
}
