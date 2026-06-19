import * as React from "react";
import { cn } from "@/lib/utils";

function Badge({
  className,
  variant = "gold",
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & {
  variant?: "gold" | "muted" | "dark";
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-sm px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em]",
        variant === "gold" &&
          "bg-gold/20 text-gold-text border border-gold/35",
        variant === "muted" && "bg-warm-100 text-warm-700",
        variant === "dark" && "bg-white/8 text-ivory border border-white/10",
        className
      )}
      {...props}
    />
  );
}

export { Badge };
