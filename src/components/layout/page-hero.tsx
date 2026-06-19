import Image from "next/image";
import { cloneElement, isValidElement } from "react";
import { PageContainer, Overline, GoldRule } from "@/components/layout/section";
import { cn } from "@/lib/utils";

export function PageHero({
  overline,
  title,
  description,
  image,
  breadcrumbs,
  dark = true,
  compact,
}: {
  overline: string;
  title: string;
  description?: string;
  image?: string;
  breadcrumbs?: React.ReactNode;
  dark?: boolean;
  compact?: boolean;
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden",
        compact ? "pt-28 pb-12 md:pt-44 md:pb-32" : "pt-36 pb-24 md:pt-44 md:pb-32",
        dark ? "bg-black text-ivory" : "bg-ivory text-warm-900"
      )}
    >
      {image && dark && (
        <>
          <Image
            src={image}
            alt=""
            fill
            className="object-cover opacity-20 scale-105"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 hero-vignette" />
        </>
      )}
      <PageContainer className="relative">
        {breadcrumbs && (
          <div className={cn(compact ? "mb-6 md:mb-10" : "mb-10")}>
            {isValidElement(breadcrumbs)
              ? cloneElement(
                  breadcrumbs as React.ReactElement<{ dark?: boolean }>,
                  { dark }
                )
              : breadcrumbs}
          </div>
        )}
        <Overline gold={dark}>{overline}</Overline>
        <GoldRule className={cn(compact ? "mb-5 md:mb-8" : "mb-8")} />
        <h1 className={cn("type-display-lg text-balance max-w-3xl", compact ? "mb-4 md:mb-7" : "mb-7")}>
          {title}
        </h1>
        {description && (
          <p
            className={cn(
              "type-body-lg max-w-xl leading-relaxed",
              dark ? "text-warm-500" : "text-warm-700"
            )}
          >
            {description}
          </p>
        )}
      </PageContainer>
    </div>
  );
}
