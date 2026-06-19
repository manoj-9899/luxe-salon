"use client";

import Image from "next/image";
import { copy } from "@/data/copy";
import { FadeIn } from "@/components/motion/fade-in";
import { GoldRule, Overline } from "@/components/layout/section";

export function FounderQuoteCompact({ image }: { image: string }) {
  const { founder } = copy.about;

  return (
    <FadeIn delay={0.08}>
      <div className="mt-8 md:mt-10 pt-8 border-t border-warm-300/40 flex gap-4 md:gap-6 items-start">
        <div className="relative h-16 w-16 md:h-20 md:w-20 shrink-0 overflow-hidden rounded-full ring-2 ring-gold/25">
          <Image
            src={image}
            alt="Aditi Rao, Founder of Luxe Studio"
            fill
            className="object-cover object-top"
            sizes="80px"
          />
        </div>
        <div className="min-w-0">
          <Overline className="mb-2">{founder.overline}</Overline>
          <blockquote className="font-display text-base md:text-xl text-warm-900 leading-snug tracking-[-0.02em] italic">
            &ldquo;{founder.quote}&rdquo;
          </blockquote>
          <p className="type-overline text-warm-muted mt-3 text-[0.625rem]">
            {founder.attribution}
          </p>
        </div>
      </div>
    </FadeIn>
  );
}
