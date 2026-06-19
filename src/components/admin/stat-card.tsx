import { cn } from "@/lib/utils";

export function StatCard({
  label,
  value,
  className,
}: {
  label: string;
  value: number | string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-sm border border-warm-300/30 bg-white p-4",
        className
      )}
    >
      <p className="text-2xl font-display text-warm-900">{value}</p>
      <p className="text-xs text-warm-muted uppercase tracking-wider mt-1">{label}</p>
    </div>
  );
}
