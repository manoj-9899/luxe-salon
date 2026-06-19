"use client";

import Image from "next/image";
import Link from "next/link";
import { useReducedMotion } from "framer-motion";
import { images } from "@/lib/images";
import type { HeroOverride } from "@/lib/content/settings";
import { copy } from "@/data/copy";
import { Button } from "@/components/ui/button";
import { Overline } from "@/components/layout/section";
import { StaggerItem } from "@/components/motion/fade-in";
import { ScrollIndicator } from "@/components/ui/scroll-indicator";
import { TrustStrip } from "@/components/sections/trust-strip";
import { cn } from "@/lib/utils";

interface HeroSectionProps {
  variant?: "home" | "bridal";
  heroOverride?: HeroOverride | null;
}

export function HeroSection({ variant = "home", heroOverride }: HeroSectionProps) {
  const reduceMotion = useReducedMotion();
  const isBridal = variant === "bridal";
  const content = isBridal ? copy.bridal.hero : copy.home.hero;

  return (
    <section className={cn(
      "relative flex flex-col",
      isBridal ? "min-h-[65svh] md:min-h-[100svh]" : "min-h-[72svh] md:min-h-[100svh]"
    )}>
      <div className="relative flex-1 flex items-end min-h-[420px] sm:min-h-[500px] md:min-h-[560px] overflow-hidden">
        <Image
          src={isBridal ? images.heroBridal : images.hero}
          alt={
            isBridal
              ? "Bridal transformation at Luxe Studio, Jubilee Hills"
              : "Luxe Studio salon interior, Jubilee Hills, Hyderabad"
          }
          fill
          priority
          className={cn(
            "object-cover object-[center_30%]",
            !reduceMotion && "hero-ken-burns"
          )}
          sizes="100vw"
        />
        <div className="absolute inset-0 hero-vignette" />

        <div className="relative w-full max-w-[1180px] mx-auto px-4 sm:px-6 md:px-12 lg:px-16 pb-14 md:pb-28 pt-28 md:pt-44">
          {reduceMotion ? (
            <HeroContent isBridal={isBridal} content={content} heroOverride={heroOverride} />
          ) : (
            <HeroContent isBridal={isBridal} content={content} heroOverride={heroOverride} animated />
          )}
        </div>

        {!isBridal && <ScrollIndicator />}
      </div>

      {!isBridal && <TrustStrip dark />}
    </section>
  );
}

type HeroCopy = typeof copy.home.hero | typeof copy.bridal.hero;

function HeroContent({
  isBridal,
  content,
  heroOverride,
  animated,
}: {
  isBridal: boolean;
  content: HeroCopy;
  heroOverride?: HeroOverride | null;
  animated?: boolean;
}) {
  const wrap = (delay: number, children: React.ReactNode, className?: string) =>
    animated ? (
      <StaggerItem delay={delay} className={className}>
        {children}
      </StaggerItem>
    ) : (
      <div className={className}>{children}</div>
    );

  const headline = content;
  const primaryHref = isBridal ? "#inquiry" : "/book-appointment";
  const secondaryHref = isBridal ? "#packages" : "#services";
  const useOverride = !isBridal && heroOverride;

  return (
    <div className="max-w-2xl">
      {wrap(
        0,
        <Overline gold className="text-gold/90 mb-4 md:mb-6">
          {content.overline}
        </Overline>
      )}
      {wrap(
        0.18,
        useOverride ? (
          <h1 className="type-display-xl text-ivory mb-4 md:mb-7 text-balance">{heroOverride.title}</h1>
        ) : (
          <h1 className="type-display-xl text-ivory mb-4 md:mb-7 text-balance">
            {headline.headlineLine1}
            <br />
            {headline.headlineLine2}
            <span className="italic text-champagne">{headline.headlineAccent}</span>
          </h1>
        )
      )}
      {wrap(
        0.36,
        <p className="text-ivory/70 type-body-lg max-w-md mb-8 md:mb-12 leading-relaxed text-sm md:text-base">
          {useOverride ? heroOverride.subtitle : content.subhead}
        </p>
      )}
      {wrap(
        0.54,
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
          <Button asChild size="lg" className="w-full sm:w-auto">
            <Link href={primaryHref}>
              {useOverride ? heroOverride.ctaText : content.ctaPrimary}
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="w-full sm:w-auto">
            <Link href={secondaryHref}>{content.ctaSecondary}</Link>
          </Button>
        </div>
      )}
    </div>
  );
}
