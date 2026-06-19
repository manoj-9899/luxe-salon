import { Clock } from "lucide-react";
import { cn } from "@/lib/utils";

export function DurationTag({
  duration,
  className,
}: {
  duration: string;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 text-xs text-warm-muted tracking-wide",
        className
      )}
    >
      <Clock className="h-3.5 w-3.5" strokeWidth={1.5} />
      {duration}
    </span>
  );
}

export function Price({
  amount,
  large,
  className,
}: {
  amount: number;
  large?: boolean;
  className?: string;
}) {
  const formatted = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

  return (
    <span className={cn("text-gold-text", className)}>
      {!large && (
        <span className="font-normal text-[10px] uppercase tracking-[0.16em] text-warm-muted block mb-0.5">
          from
        </span>
      )}
      <span
        className={cn(
          "font-display font-medium tracking-[-0.02em]",
          large ? "text-4xl md:text-5xl" : "text-xl"
        )}
      >
        {formatted}
      </span>
    </span>
  );
}
