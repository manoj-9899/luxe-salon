import type { ActivityRecord } from "@/lib/admin/customer-types";
import { LEAD_TYPE_LABELS } from "@/lib/admin/customer-types";
import { formatLeadDate } from "@/components/admin/lead-format";
import { cn } from "@/lib/utils";

const TYPE_STYLES: Record<ActivityRecord["type"], string> = {
  appointments: "bg-gold/15 text-gold-text border-gold/30",
  contact: "bg-warm-100 text-warm-700 border-warm-300/40",
  bridal: "bg-black/5 text-warm-900 border-warm-300/40",
  service: "bg-success/10 text-success border-success/30",
};

export function ActivityTimeline({ activities }: { activities: ActivityRecord[] }) {
  if (activities.length === 0) {
    return <p className="text-sm text-warm-muted py-4">No activity yet.</p>;
  }

  return (
    <ol className="space-y-4">
      {activities.map((activity) => (
        <li
          key={`${activity.type}-${activity.id}`}
          className="flex gap-4 border-l-2 border-gold/30 pl-4 py-1"
        >
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span
                className={cn(
                  "text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded-sm border",
                  TYPE_STYLES[activity.type]
                )}
              >
                {LEAD_TYPE_LABELS[activity.type]}
              </span>
              <span className="text-xs text-warm-muted capitalize">{activity.status}</span>
            </div>
            <p className="text-sm font-medium text-warm-900">{activity.summary}</p>
            {activity.detail && (
              <p className="text-sm text-warm-muted mt-0.5 line-clamp-2">{activity.detail}</p>
            )}
            <p className="text-xs text-warm-muted mt-1">{formatLeadDate(activity.createdAt)}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
