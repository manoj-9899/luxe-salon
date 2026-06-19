"use client";

import { copy } from "@/data/copy";
import { StaggerItem } from "@/components/motion/fade-in";
import { cn } from "@/lib/utils";

export function TrustStrip({ dark }: { dark?: boolean }) {
  const credentials = copy.home.trust;

  return (
    <div
      className={cn(
        "border-t",
        dark
          ? "border-white/10 bg-black/80 backdrop-blur-md"
          : "border-warm-300/30 bg-white/70 backdrop-blur-sm"
      )}
    >
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6 md:px-12 lg:px-16">
        <div className="flex gap-6 overflow-x-auto luxury-scroll snap-x py-5 md:py-9 md:justify-between md:overflow-visible">
          {credentials.map((item, i) => (
            <StaggerItem
              key={item.label}
              delay={0.45 + i * 0.12}
              className={cn(
                "flex flex-col gap-0.5 shrink-0 snap-center min-w-[140px] sm:min-w-0 sm:flex-row sm:items-baseline sm:gap-3",
                i > 0 && "sm:pl-10 sm:border-l sm:border-white/10"
              )}
            >
              <span
                className={cn(
                  "font-display text-lg md:text-xl tracking-[-0.02em]",
                  dark ? "text-ivory" : "text-warm-900"
                )}
              >
                {item.value}
              </span>
              <span className="flex flex-col">
                <span
                  className={cn(
                    "type-overline text-[0.625rem]",
                    dark ? "text-ivory/80" : "text-warm-muted"
                  )}
                >
                  {item.label}
                </span>
                {"detail" in item && item.detail && (
                  <span
                    className={cn(
                      "text-xs mt-0.5",
                      dark ? "text-ivory/65" : "text-warm-muted"
                    )}
                  >
                    {item.detail}
                  </span>
                )}
              </span>
            </StaggerItem>
          ))}
        </div>
      </div>
    </div>
  );
}
