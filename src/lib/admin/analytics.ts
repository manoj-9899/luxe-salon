import "server-only";
import type {
  AnalyticsSummary,
  ChartBarItem,
  MonthlyTrendItem,
} from "@/lib/admin/customer-types";
import { countCustomers, fetchAllActivityRecords } from "@/lib/admin/customers";
import { fetchLeadCounts } from "@/lib/admin/leads";
import type { SubmissionStatus } from "@/lib/supabase/types";

const STATUS_ORDER: SubmissionStatus[] = [
  "pending",
  "reviewed",
  "contacted",
  "confirmed",
  "cancelled",
  "completed",
];

const STATUS_LABELS: Record<SubmissionStatus, string> = {
  pending: "Pending",
  reviewed: "Reviewed",
  contacted: "Contacted",
  confirmed: "Confirmed",
  cancelled: "Cancelled",
  completed: "Completed",
};

export async function fetchAnalyticsSummary(): Promise<AnalyticsSummary> {
  const [counts, customers] = await Promise.all([fetchLeadCounts(), countCustomers()]);

  return {
    appointments: counts.appointments,
    contact: counts.contact,
    bridal: counts.bridal,
    service: counts.service,
    customers,
    pending: counts.pending,
  };
}

export async function fetchLeadsByType(): Promise<ChartBarItem[]> {
  const counts = await fetchLeadCounts();
  return [
    { label: "Bookings", value: counts.appointments },
    { label: "Contact", value: counts.contact },
    { label: "Bridal", value: counts.bridal },
    { label: "Service", value: counts.service },
  ];
}

export async function fetchLeadsByStatus(): Promise<ChartBarItem[]> {
  const records = await fetchAllActivityRecords();
  const tally = new Map<SubmissionStatus, number>();

  for (const status of STATUS_ORDER) {
    tally.set(status, 0);
  }

  for (const record of records) {
    tally.set(record.status, (tally.get(record.status) ?? 0) + 1);
  }

  return STATUS_ORDER.map((status) => ({
    label: STATUS_LABELS[status],
    value: tally.get(status) ?? 0,
  })).filter((item) => item.value > 0);
}

export async function fetchMonthlyTrends(months = 12): Promise<MonthlyTrendItem[]> {
  const records = await fetchAllActivityRecords();
  const now = new Date();
  const buckets = new Map<string, MonthlyTrendItem>();

  for (let i = months - 1; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const month = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    const label = new Intl.DateTimeFormat("en-IN", {
      month: "short",
      year: "2-digit",
    }).format(d);
    buckets.set(month, {
      month,
      label,
      total: 0,
      booking: 0,
      contact: 0,
      bridal: 0,
      service: 0,
    });
  }

  for (const record of records) {
    const month = record.createdAt.slice(0, 7);
    const bucket = buckets.get(month);
    if (!bucket) continue;

    bucket.total += 1;
    if (record.type === "appointments") bucket.booking += 1;
    else if (record.type === "contact") bucket.contact += 1;
    else if (record.type === "bridal") bucket.bridal += 1;
    else if (record.type === "service") bucket.service += 1;
  }

  return [...buckets.values()];
}
