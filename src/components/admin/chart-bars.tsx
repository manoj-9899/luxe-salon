import type { ChartBarItem } from "@/lib/admin/customer-types";

export function ChartBars({
  title,
  items,
  emptyMessage = "No data yet.",
}: {
  title: string;
  items: ChartBarItem[];
  emptyMessage?: string;
}) {
  const max = Math.max(...items.map((i) => i.value), 1);

  return (
    <div className="bg-white border border-warm-300/30 rounded-sm p-6">
      <h2 className="text-sm font-semibold uppercase tracking-widest text-warm-muted mb-6">
        {title}
      </h2>
      {items.length === 0 ? (
        <p className="text-sm text-warm-muted text-center py-6">{emptyMessage}</p>
      ) : (
        <ul className="space-y-4">
          {items.map((item) => (
            <li key={item.label}>
              <div className="flex items-center justify-between gap-3 mb-1.5">
                <span className="text-sm text-warm-900">{item.label}</span>
                <span className="text-sm font-medium text-warm-700 tabular-nums">
                  {item.value}
                </span>
              </div>
              <div className="h-2 rounded-full bg-warm-100 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gold transition-all"
                  style={{ width: `${(item.value / max) * 100}%` }}
                />
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
