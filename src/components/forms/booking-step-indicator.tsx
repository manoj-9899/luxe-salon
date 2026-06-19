import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const steps = [
  { num: 1, label: "Service" },
  { num: 2, label: "Date & Time" },
  { num: 3, label: "Details" },
];

export function BookingStepIndicator({ current }: { current: number }) {
  return (
    <nav aria-label="Booking progress">
      <ol className="flex items-center justify-between max-w-md mx-auto">
        {steps.map((step, i) => (
          <li key={step.num} className="flex items-center flex-1 last:flex-none">
            <div className="flex flex-col items-center">
              <div
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-full border-2 text-xs font-semibold transition-colors",
                  current > step.num
                    ? "border-gold bg-gold text-black"
                    : current === step.num
                      ? "border-gold bg-gold text-black"
                      : "border-warm-300 text-warm-muted"
                )}
                aria-current={current === step.num ? "step" : undefined}
              >
                {current > step.num ? <Check className="h-4 w-4" /> : step.num}
              </div>
              <span className="text-[10px] sm:text-xs mt-2 text-warm-muted text-center max-w-[4.5rem] leading-tight">
                {step.label}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div
                className={cn(
                  "h-px flex-1 mx-2",
                  current > step.num ? "bg-gold" : "bg-warm-300"
                )}
              />
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
