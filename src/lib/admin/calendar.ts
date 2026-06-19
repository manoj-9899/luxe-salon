import "server-only";
import { createAdminClient } from "@/lib/supabase/admin";
import type { SubmissionStatus } from "@/lib/supabase/types";
import {
  type CalendarAppointment,
  parseTimeSlot,
} from "@/lib/admin/calendar-utils";

export type { CalendarAppointment } from "@/lib/admin/calendar-utils";
export {
  addDays,
  addMonths,
  endOfMonth,
  formatDateKey,
  parseDateKey,
  startOfMonth,
  startOfWeek,
  MONTH_NAMES,
  WEEKDAY_LABELS,
} from "@/lib/admin/calendar-utils";

function mapRow(row: {
  id: string;
  customer_name: string;
  service_name: string;
  service_category: string;
  preferred_date: string;
  preferred_time: string;
  status: SubmissionStatus;
  customer_phone: string;
  customer_email: string | null;
  notes: string | null;
}): CalendarAppointment {
  const timeSortMinutes = parseTimeSlot(row.preferred_time) ?? 24 * 60;
  return {
    id: row.id,
    customerName: row.customer_name,
    serviceName: row.service_name,
    serviceCategory: row.service_category,
    date: row.preferred_date,
    time: row.preferred_time,
    status: row.status,
    phone: row.customer_phone,
    email: row.customer_email,
    notes: row.notes,
    timeSortMinutes,
  };
}

export async function fetchAppointmentsInRange(
  startDate: string,
  endDate: string
): Promise<CalendarAppointment[]> {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("appointments")
    .select(
      "id, customer_name, service_name, service_category, preferred_date, preferred_time, status, customer_phone, customer_email, notes"
    )
    .gte("preferred_date", startDate)
    .lte("preferred_date", endDate)
    .order("preferred_date")
    .order("preferred_time");

  if (error) throw error;

  return (data ?? [])
    .map(mapRow)
    .sort((a, b) => {
      if (a.date !== b.date) return a.date.localeCompare(b.date);
      return a.timeSortMinutes - b.timeSortMinutes;
    });
}
