import type { MonthlyTrendItem } from "@/lib/admin/customer-types";

export function ChartTrend({
  title,
  items,
}: {
  title: string;
  items: MonthlyTrendItem[];
}) {
  const max = Math.max(...items.map((i) => i.total), 1);
  const hasData = items.some((i) => i.total > 0);

  return (
    <div className="bg-white border border-warm-300/30 rounded-sm p-6">
      <h2 className="text-sm font-semibold uppercase tracking-widest text-warm-muted mb-6">
        {title}
      </h2>
      {!hasData ? (
        <p className="text-sm text-warm-muted text-center py-6">No inquiries yet.</p>
      ) : (
        <div className="flex items-end gap-2 sm:gap-3 h-40">
          {items.map((item) => (
            <div
              key={item.month}
              className="flex-1 flex flex-col items-center gap-2 min-w-0"
            >
              <span className="text-[10px] text-warm-muted tabular-nums">{item.total}</span>
              <div
                className="w-full rounded-t-sm bg-gold/80 min-h-[4px] transition-all"
                style={{
                  height: `${Math.max((item.total / max) * 100, item.total > 0 ? 8 : 0)}%`,
                }}
                title={`${item.label}: ${item.total} inquiries`}
              />
              <span className="text-[9px] sm:text-[10px] text-warm-muted truncate w-full text-center">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
