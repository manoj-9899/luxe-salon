import Image from "next/image";
import Link from "next/link";
import { FadeIn } from "@/components/motion/fade-in";
import { getFeaturedStaff } from "@/lib/content/staff";
import { copy } from "@/data/copy";
import {
  PageContainer,
  Section,
  SectionIntro,
} from "@/components/layout/section";

export async function FeaturedExpertsSection({
  title,
  lead,
  overline = "Our experts",
}: {
  title?: string;
  lead?: string;
  overline?: string;
}) {
  const staff = await getFeaturedStaff(4);
  if (staff.length === 0) return null;

  return (
    <Section theme="elevated">
      <PageContainer>
        <FadeIn>
          <SectionIntro
            overline={overline}
            title={title ?? "Meet our experts"}
            lead={
              lead ??
              "Senior artists across hair, skin, makeup, and bridal — each with years of hands-on experience."
            }
          />
        </FadeIn>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
          {staff.map((member, i) => (
            <FadeIn key={member.id} delay={i * 0.08}>
              <div className="img-editorial relative aspect-[3/4] overflow-hidden rounded-sm mb-3 md:mb-4">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover"
                  sizes="(max-width:768px) 50vw, 25vw"
                />
              </div>
              <h3 className="font-display text-base md:text-lg tracking-[-0.01em]">{member.name}</h3>
              <p className="text-gold-text text-[10px] md:text-xs uppercase tracking-[0.16em] mt-0.5 md:mt-1">
                {member.roleLabel}
              </p>
              <p className="text-xs md:text-sm text-warm-muted mt-1 line-clamp-2 hidden sm:block">{member.specialty}</p>
              <p className="text-[10px] md:text-xs text-warm-muted mt-0.5 hidden md:block">{member.experienceLabel}</p>
              {member.instagramUrl && (
                <Link
                  href={member.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-gold-text hover:underline mt-2 inline-block"
                >
                  Instagram
                </Link>
              )}
            </FadeIn>
          ))}
        </div>
      </PageContainer>
    </Section>
  );
}

export async function BridalExpertsStrip() {
  const { team: content } = copy.about;
  return (
    <FeaturedExpertsSection
      overline="Bridal team"
      title="Your wedding-day artists"
      lead={content.lead}
    />
  );
}
