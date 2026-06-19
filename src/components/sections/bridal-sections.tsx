import Link from "next/link";
import { Suspense } from "react";
import { copy } from "@/data/copy";
import { getGalleryByCategory } from "@/lib/content/gallery";
import { FadeIn } from "@/components/motion/fade-in";
import { BridalPackagesDisplay } from "@/components/business/bridal-packages-display";
import { BridalGalleryCarousel } from "@/components/business/bridal-gallery-carousel";
import { BridalInquiryForm } from "@/components/forms/bridal-inquiry-form";
import {
  PageContainer,
  Section,
  SectionIntro,
} from "@/components/layout/section";

export function BridalPackagesSection() {
  const content = copy.bridal.packages;

  return (
    <Section theme="accent" id="packages">
      <PageContainer>
        <FadeIn>
          <SectionIntro
            overline={content.overline}
            title={content.title}
            lead={content.lead}
            align="center"
            gold
            className="mx-auto [&_h2]:text-ivory [&_p]:text-warm-500"
          />
        </FadeIn>
        <FadeIn delay={0.08}>
          <BridalPackagesDisplay />
        </FadeIn>
      </PageContainer>
    </Section>
  );
}

export async function BridalPortfolioSection() {
  const images = (await getGalleryByCategory("bridal")).slice(0, 6);
  const content = copy.bridal.portfolio;

  return (
    <Section theme="light" id="portfolio">
      <PageContainer>
        <FadeIn>
          <SectionIntro
            overline={content.overline}
            title={content.title}
            lead={content.lead}
          />
        </FadeIn>
        <FadeIn delay={0.1}>
          <BridalGalleryCarousel images={images} />
        </FadeIn>
        <div className="mt-8 md:mt-10 text-center">
          <Link href="/gallery/bridal" className="link-luxury">
            {content.link}
          </Link>
        </div>
      </PageContainer>
    </Section>
  );
}

export function BridalInquirySection() {
  const content = copy.bridal.inquiry;

  return (
    <Section theme="elevated" id="inquiry" className="scroll-mt-24">
      <PageContainer narrow>
        <FadeIn>
          <SectionIntro
            overline={content.overline}
            title={content.title}
            lead={content.lead}
            align="center"
            className="mx-auto"
          />
        </FadeIn>
        <FadeIn delay={0.1}>
          <div className="relative border border-gold/25 bg-white p-5 sm:p-8 md:p-10 rounded-sm shadow-[0_8px_40px_rgba(0,0,0,0.06)]">
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
            <Suspense fallback={<div className="text-center text-warm-muted py-8">Loading form…</div>}>
              <BridalInquiryForm />
            </Suspense>
          </div>
        </FadeIn>
      </PageContainer>
    </Section>
  );
}
