import Link from "next/link";
import { siteConfig } from "@/data/site";
import { images } from "@/lib/images";
import { copy } from "@/data/copy";
import { FadeIn } from "@/components/motion/fade-in";
import { EditorialImage } from "@/components/ui/editorial-image";
import {
  PageContainer,
  Section,
  Overline,
  GoldRule,
} from "@/components/layout/section";

export function SocialStrip() {
  const content = copy.home.social;

  return (
    <Section theme="light" className="!py-12 md:!py-28">
      <PageContainer>
        <div className="grid md:grid-cols-12 gap-8 md:gap-16 items-center">
          <FadeIn className="md:col-span-5 hidden sm:block">
            <EditorialImage
              src={images.social}
              alt="Behind the chair at Luxe Studio, Hyderabad"
              aspect="4/5"
              sizes="(max-width:768px) 100vw, 38vw"
            />
          </FadeIn>
          <FadeIn delay={0.12} className="md:col-span-7">
            <Overline>{content.overline}</Overline>
            <GoldRule className="mb-6" />
            <h2 className="type-display-md text-warm-900 mb-5 text-balance">
              {content.title}
            </h2>
            <p className="type-body-lg text-warm-700 max-w-md mb-8 leading-relaxed">
              {content.body}
            </p>
            <Link
              href={siteConfig.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="link-luxury"
            >
              {content.handle}
            </Link>
          </FadeIn>
        </div>
      </PageContainer>
    </Section>
  );
}
