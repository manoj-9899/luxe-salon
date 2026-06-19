import Link from "next/link";
import { images } from "@/lib/images";
import { copy } from "@/data/copy";
import { FadeIn } from "@/components/motion/fade-in";
import { Button } from "@/components/ui/button";
import { EditorialImage } from "@/components/ui/editorial-image";
import {
  PageContainer,
  Section,
  GoldRule,
  Overline,
} from "@/components/layout/section";

export function BridalHighlightSection() {
  const content = copy.home.bridal;

  return (
    <Section theme="accent" id="bridal" className="relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(201,168,106,0.05),transparent_55%)]" />
      <PageContainer className="relative">
        <div className="grid md:grid-cols-2 gap-8 md:gap-20 items-center">
          <FadeIn className="order-1">
            <Overline gold>{content.overline}</Overline>
            <GoldRule className="mb-4 md:mb-8" />
            <h2 className="type-display-lg text-ivory mb-4 md:mb-6 text-balance">
              {content.title[0]}
              <br />
              <span className="italic text-champagne">{content.titleAccent}</span>
            </h2>
            <p className="type-body-lg text-warm-500 leading-relaxed mb-2 md:mb-3 max-w-md text-sm md:text-base">
              {content.body}
            </p>
            <p className="font-display text-lg md:text-xl text-gold mb-6 md:mb-12 tracking-[-0.01em]">
              {content.price}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
              <Button asChild size="lg" className="w-full sm:w-auto">
                <Link href="/bridal#inquiry">{content.ctaPrimary}</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="w-full sm:w-auto">
                <Link href="/bridal#packages">{content.ctaSecondary}</Link>
              </Button>
            </div>
          </FadeIn>
          <FadeIn delay={0.12} className="order-2">
            <div className="editorial-frame md:ml-10 max-w-md mx-auto md:max-w-none">
              <EditorialImage
                src={images.heroBridal}
                alt="Bridal makeup and hair at Luxe Studio"
                aspect="16/9"
                className="md:aspect-[4/5]"
                sizes="(max-width:768px) 100vw, 45vw"
              />
            </div>
          </FadeIn>
        </div>
      </PageContainer>
    </Section>
  );
}

export function BridalSpotlight() {
  return (
    <Section theme="accent" className="!py-20 md:!py-24 border-t border-white/8">
      <PageContainer className="flex flex-col md:flex-row items-start md:items-center justify-between gap-10">
        <div className="max-w-xl">
          <Overline gold className="mb-4">Bridal Studio</Overline>
          <p className="font-display text-2xl md:text-3xl text-ivory leading-snug tracking-[-0.02em] text-balance">
            {copy.services.bridalSpotlight}
          </p>
        </div>
        <Button asChild size="lg" className="shrink-0">
          <Link href="/bridal#inquiry">Request Consultation</Link>
        </Button>
      </PageContainer>
    </Section>
  );
}
