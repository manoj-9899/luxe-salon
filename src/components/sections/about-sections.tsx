import { certifications, awards } from "@/data/team";
import { copy } from "@/data/copy";
import { getActiveStaff } from "@/lib/content/staff";
import { FadeIn } from "@/components/motion/fade-in";
import { TeamCarousel } from "@/components/business/team-carousel";
import {
  PageContainer,
  Section,
  SectionIntro,
} from "@/components/layout/section";

export async function TeamSection() {
  const staff = await getActiveStaff();
  const { team: content } = copy.about;

  if (staff.length === 0) return null;

  return (
    <Section theme="elevated" id="team">
      <PageContainer>
        <FadeIn>
          <SectionIntro
            overline={content.overline}
            title="Meet our experts"
            lead={content.lead}
          />
        </FadeIn>
        <FadeIn delay={0.08}>
          <TeamCarousel members={staff} />
        </FadeIn>
      </PageContainer>
    </Section>
  );
}

export function RecognitionSection() {
  const { awards: awardContent } = copy.about;

  return (
    <Section theme="light" id="recognition">
      <PageContainer>
        <FadeIn>
          <SectionIntro
            overline="Credentials"
            title="Training & recognition"
            lead="Professional certifications and honours that reflect our standards — every day, not just on award nights."
            align="center"
          />
        </FadeIn>

        <FadeIn delay={0.06}>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-4 gap-y-6 md:gap-y-8 mb-10 md:mb-12">
            {certifications.map((cert) => (
              <div key={cert.name} className="text-center px-1">
                <p className="font-display text-sm md:text-base tracking-[-0.01em] leading-snug">
                  {cert.name}
                </p>
                <p className="text-[10px] text-warm-muted mt-1 uppercase tracking-[0.12em] leading-relaxed">
                  {cert.issuer}
                </p>
              </div>
            ))}
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="border-t border-warm-300/40 pt-8 md:pt-10">
            <p className="type-overline text-gold-text text-center mb-6">
              {awardContent.overline}
            </p>
            <ul className="divide-y divide-warm-300/40 max-w-xl mx-auto">
              {awards.map((award) => (
                <li
                  key={award.name}
                  className="flex justify-between gap-4 py-4 first:pt-0 last:pb-0"
                >
                  <div className="min-w-0">
                    <p className="font-display text-base md:text-lg tracking-[-0.01em]">
                      {award.name}
                    </p>
                    <p className="text-xs text-warm-muted mt-0.5">{award.org}</p>
                  </div>
                  <span className="type-overline text-[0.625rem] text-gold-text shrink-0 pt-0.5">
                    {award.year}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </FadeIn>
      </PageContainer>
    </Section>
  );
}
