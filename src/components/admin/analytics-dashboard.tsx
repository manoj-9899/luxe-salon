import type { AnalyticsSummary, ChartBarItem, MonthlyTrendItem } from "@/lib/admin/customer-types";
import { ChartBars } from "@/components/admin/chart-bars";
import { ChartTrend } from "@/components/admin/chart-trend";
import { StatCard } from "@/components/admin/stat-card";

export function AnalyticsDashboard({
  summary,
  leadsByType,
  leadsByStatus,
  monthlyTrends,
}: {
  summary: AnalyticsSummary;
  leadsByType: ChartBarItem[];
  leadsByStatus: ChartBarItem[];
  monthlyTrends: MonthlyTrendItem[];
}) {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        <StatCard label="Bookings" value={summary.appointments} />
        <StatCard label="Contact" value={summary.contact} />
        <StatCard label="Bridal" value={summary.bridal} />
        <StatCard label="Service" value={summary.service} />
        <StatCard label="Customers" value={summary.customers} className="border-gold/40 bg-gold/5" />
      </div>

      {summary.pending > 0 && (
        <p className="text-sm text-warm-700 bg-gold/10 border border-gold/25 rounded-sm px-4 py-3">
          <strong>{summary.pending}</strong> lead{summary.pending === 1 ? "" : "s"} awaiting
          follow-up — manage in{" "}
          <a href="/admin/leads" className="text-gold-text hover:underline font-medium">
            Leads
          </a>
        </p>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        <ChartBars title="Leads by type" items={leadsByType} />
        <ChartBars title="Leads by status" items={leadsByStatus} emptyMessage="No leads yet." />
      </div>

      <ChartTrend title="Monthly inquiry trends" items={monthlyTrends} />
    </div>
  );
}
