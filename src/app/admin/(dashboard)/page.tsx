import type { Metadata } from "next";
import { AnalyticsDashboard } from "@/components/admin/analytics-dashboard";
import { AdminSetupRequired } from "@/components/admin/admin-setup-required";
import { isAdminConfigured } from "@/lib/admin/auth";
import { isAdminUserSeeded } from "@/lib/admin/bootstrap";
import {
  fetchAnalyticsSummary,
  fetchLeadsByStatus,
  fetchLeadsByType,
  fetchMonthlyTrends,
} from "@/lib/admin/analytics";

export const metadata: Metadata = {
  title: "Overview",
  robots: { index: false, follow: false },
};

export default async function AdminOverviewPage() {
  if (!isAdminConfigured()) {
    const adminSeeded = await isAdminUserSeeded();
    return <AdminSetupRequired adminSeeded={adminSeeded} />;
  }

  const [summary, leadsByType, leadsByStatus, monthlyTrends] = await Promise.all([
    fetchAnalyticsSummary(),
    fetchLeadsByType(),
    fetchLeadsByStatus(),
    fetchMonthlyTrends(),
  ]);

  return (
    <>
      <div className="mb-8">
        <h1 className="font-display text-3xl text-warm-900">Overview</h1>
        <p className="text-sm text-warm-muted mt-2">
          Website performance at a glance — inquiries, customers, and trends from all lead sources.
        </p>
      </div>
      <AnalyticsDashboard
        summary={summary}
        leadsByType={leadsByType}
        leadsByStatus={leadsByStatus}
        monthlyTrends={monthlyTrends}
      />
    </>
  );
}
