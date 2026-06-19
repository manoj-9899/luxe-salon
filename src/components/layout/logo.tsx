import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({
  className,
  light,
}: {
  className?: string;
  light?: boolean;
}) {
  return (
    <Link href="/" className={cn("group inline-flex flex-col gap-0.5", className)}>
      <span className="flex items-baseline gap-2">
        <span
          className={cn(
            "font-display text-[1.35rem] tracking-[-0.02em]",
            light ? "text-ivory" : "text-ivory"
          )}
        >
          Luxe
        </span>
        <span
          className={cn(
            "font-display text-[1.35rem] tracking-[-0.02em] italic text-champagne"
          )}
        >
          Studio
        </span>
      </span>
      <span className="gold-rule-wide max-w-[72px] opacity-60 group-hover:opacity-100 transition-opacity" />
      <span
        className={cn(
          "text-[9px] uppercase tracking-[0.28em] mt-1",
          light ? "text-warm-500" : "text-warm-500"
        )}
      >
        Salon & Spa
      </span>
    </Link>
  );
}
