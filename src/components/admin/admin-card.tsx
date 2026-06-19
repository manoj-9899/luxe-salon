import { cn } from "@/lib/utils";

export function AdminCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "bg-white border border-warm-300/30 rounded-sm",
        className
      )}
    >
      {children}
    </div>
  );
}
