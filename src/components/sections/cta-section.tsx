import Link from "next/link";
import { copy } from "@/data/copy";
import { FadeIn } from "@/components/motion/fade-in";
import { Button } from "@/components/ui/button";
import {
  PageContainer,
  Section,
  GoldRule,
  Overline,
} from "@/components/layout/section";

type CtaContent = {
  overline: string;
  title: string;
  body: string;
  ctaPrimary: string;
  ctaSecondary: string;
};

type CtaVariant = "home" | "about" | "services" | "bridal";

const ctaCopy: Record<CtaVariant, CtaContent> = {
  home: copy.home.cta,
  about: copy.about.cta,
  services: copy.services.cta,
  bridal: copy.bridal.cta,
};

const ctaLinks: Record<CtaVariant, { primary: string; secondary: string }> = {
  home: { primary: "/book-appointment", secondary: "/bridal#inquiry" },
  about: { primary: "/book-appointment", secondary: "/bridal#inquiry" },
  services: { primary: "/book-appointment", secondary: "/bridal#inquiry" },
  bridal: { primary: "/bridal#inquiry", secondary: "/bridal#packages" },
};

export function FooterCTABand({ variant = "home" }: { variant?: CtaVariant }) {
  const content = ctaCopy[variant];
  const links = ctaLinks[variant];

  return (
    <Section theme="dark" className="cta-glow py-14 md:py-36 relative overflow-hidden">
      <PageContainer className="text-center relative max-w-3xl">
        <FadeIn>
          <Overline gold className="text-center">
            {content.overline}
          </Overline>
          <GoldRule center className="mb-8" />
          <h2 className="type-display-lg text-ivory mb-6 text-balance">
            {content.title}
          </h2>
          <p className="type-body-lg text-warm-500 mb-8 md:mb-12 max-w-md mx-auto leading-relaxed text-sm md:text-base">
            {content.body}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center">
            <Button asChild size="lg" className="w-full sm:w-auto">
              <Link href={links.primary}>{content.ctaPrimary}</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="w-full sm:w-auto">
              <Link href={links.secondary}>{content.ctaSecondary}</Link>
            </Button>
          </div>
        </FadeIn>
      </PageContainer>
    </Section>
  );
}
