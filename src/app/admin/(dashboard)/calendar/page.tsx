import type { Metadata } from "next";
import { Suspense } from "react";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { AdminSetupRequired } from "@/components/admin/admin-setup-required";
import { CalendarDashboard } from "@/components/admin/calendar-dashboard";
import { isAdminConfigured } from "@/lib/admin/auth";
import {
  addDays,
  addMonths,
  endOfMonth,
  fetchAppointmentsInRange,
  formatDateKey,
  parseDateKey,
  startOfMonth,
  startOfWeek,
  type CalendarAppointment,
} from "@/lib/admin/calendar";

export const metadata: Metadata = {
  title: "Calendar",
  robots: { index: false, follow: false },
};

type CalendarView = "month" | "week" | "day";

function rangeForView(view: CalendarView, dateKey: string): { start: string; end: string } {
  const focus = parseDateKey(dateKey);
  if (view === "day") {
    return { start: dateKey, end: dateKey };
  }
  if (view === "week") {
    const weekStart = startOfWeek(focus);
    const weekEnd = addDays(weekStart, 6);
    return { start: formatDateKey(weekStart), end: formatDateKey(weekEnd) };
  }
  const monthStart = startOfMonth(focus);
  const monthEnd = endOfMonth(focus);
  const gridStart = startOfWeek(monthStart);
  const gridEnd = addDays(monthEnd, 6);
  return { start: formatDateKey(gridStart), end: formatDateKey(gridEnd) };
}

function CalendarSetupPrompt() {
  return (
    <div className="max-w-lg">
      <h1 className="font-display text-2xl text-warm-900 mb-3">Could not load calendar</h1>
      <p className="text-sm text-warm-muted leading-relaxed">
        Ensure migrations 001–004 are applied and appointments exist in Supabase.
      </p>
    </div>
  );
}

export default async function AdminCalendarPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  if (!isAdminConfigured()) return <AdminSetupRequired />;

  const params = await searchParams;
  const view = (params.view as CalendarView) || "day";
  const dateKey = params.date || formatDateKey(new Date());
  const { start, end } = rangeForView(view, dateKey);

  let appointments: CalendarAppointment[] = [];
  try {
    appointments = await fetchAppointmentsInRange(start, end);
  } catch {
    return <CalendarSetupPrompt />;
  }

  return (
    <>
      <AdminPageHeader
        title="Calendar"
        description="Read-only scheduling view. Update appointment status from the detail panel."
      />
      <Suspense fallback={<p className="text-sm text-warm-muted">Loading calendar…</p>}>
        <CalendarDashboard
          appointments={appointments}
          initialDate={dateKey}
          initialView={view}
        />
      </Suspense>
    </>
  );
}
