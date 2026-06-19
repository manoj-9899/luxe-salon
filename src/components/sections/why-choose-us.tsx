import Link from "next/link";
import { copy } from "@/data/copy";
import { FadeIn } from "@/components/motion/fade-in";
import {
  PageContainer,
  Section,
  SectionIntro,
} from "@/components/layout/section";

export function WhyChooseUsSection() {
  const { standard } = copy.services;

  return (
    <Section theme="elevated">
      <PageContainer>
        <FadeIn>
          <SectionIntro
            overline={standard.overline}
            title={standard.title}
            lead={standard.lead}
            align="center"
          />
        </FadeIn>
        <div className="grid md:grid-cols-2 gap-px bg-warm-300/20">
          {standard.features.map((f, i) => (
            <FadeIn key={f.title} delay={i * 0.1}>
              <div className="bg-surface-elevated p-10 md:p-14 h-full group hover:bg-white transition-colors duration-[600ms] ease-[cubic-bezier(0.16,1,0.3,1)]">
                <span className="font-display text-3xl text-warm-400/80 group-hover:text-warm-400 transition-colors duration-500 mb-8 block" aria-hidden>
                  {f.number}
                </span>
                <h3 className="font-display text-xl md:text-2xl mb-4 tracking-[-0.02em]">
                  {f.title}
                </h3>
                <p className="text-sm md:text-base text-warm-700 leading-relaxed max-w-sm">
                  {f.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
        <p className="text-center mt-14">
          <Link href="/about#certifications" className="link-luxury">
            {standard.link}
          </Link>
        </p>
      </PageContainer>
    </Section>
  );
}
