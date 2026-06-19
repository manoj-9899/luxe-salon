import Link from "next/link";
import { testimonials } from "@/data/testimonials";
import { copy } from "@/data/copy";
import { FadeIn } from "@/components/motion/fade-in";
import { TestimonialsCarousel } from "@/components/business/testimonials-carousel";
import {
  PageContainer,
  Section,
  SectionIntro,
} from "@/components/layout/section";

export function TestimonialsSection({
  limit = 3,
  dark = true,
  variant = "home",
  compact = false,
}: {
  limit?: number;
  dark?: boolean;
  variant?: "home" | "bridal";
  compact?: boolean;
}) {
  const items = testimonials.slice(0, limit);
  const content = variant === "bridal" ? copy.bridal.testimonials : copy.home.testimonials;
  const sectionDark = variant === "bridal" ? false : dark;

  return (
    <Section theme={sectionDark ? "dark" : "light"} id="testimonials">
      <PageContainer>
        <FadeIn>
          <SectionIntro
            overline={content.overline}
            title={content.title}
            lead={"lead" in content ? content.lead : undefined}
            align="center"
            gold={sectionDark}
            className={sectionDark ? "[&_h2]:text-ivory [&_p]:text-warm-500" : undefined}
          />
        </FadeIn>
        <FadeIn delay={0.1}>
          <TestimonialsCarousel items={items} dark={sectionDark} compact={compact} />
        </FadeIn>
        {limit <= 3 && variant === "home" && (
          <div className="mt-10 md:mt-16 text-center">
            <Link href="/reviews" className="link-luxury">
              {copy.home.testimonials.link}
            </Link>
          </div>
        )}
      </PageContainer>
    </Section>
  );
}
