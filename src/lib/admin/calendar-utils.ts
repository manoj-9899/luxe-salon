import { TIME_SLOTS } from "@/lib/validations/appointments";
import type { SubmissionStatus } from "@/lib/supabase/types";

export interface CalendarAppointment {
  id: string;
  customerName: string;
  serviceName: string;
  serviceCategory: string;
  date: string;
  time: string;
  status: SubmissionStatus;
  phone: string;
  email: string | null;
  notes: string | null;
  timeSortMinutes: number;
}

function parseTimeSlotInternal(time: string): number | null {
  const match = time.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!match) return null;

  let hours = parseInt(match[1], 10);
  const minutes = parseInt(match[2], 10);
  const period = match[3].toUpperCase();

  if (period === "PM" && hours !== 12) hours += 12;
  if (period === "AM" && hours === 12) hours = 0;

  return hours * 60 + minutes;
}

const TIME_SLOT_MINUTES: Record<string, number> = Object.fromEntries(
  TIME_SLOTS.map((slot, i) => [slot, parseTimeSlotInternal(slot) ?? i * 30])
);

/** Map discrete TIME_SLOTS labels to sortable minutes (unknown → end of day). */
export function parseTimeSlot(time: string): number | null {
  if (TIME_SLOT_MINUTES[time] !== undefined) return TIME_SLOT_MINUTES[time];
  return parseTimeSlotInternal(time);
}

export function formatDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function parseDateKey(key: string): Date {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(y, m - 1, d);
}

export function startOfMonth(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), 1);
}

export function endOfMonth(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth() + 1, 0);
}

export function startOfWeek(date: Date): Date {
  const d = new Date(date);
  const day = d.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  d.setDate(d.getDate() + diff);
  d.setHours(0, 0, 0, 0);
  return d;
}

export function addDays(date: Date, days: number): Date {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}

export function addMonths(date: Date, months: number): Date {
  return new Date(date.getFullYear(), date.getMonth() + months, date.getDate());
}

export const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export const WEEKDAY_LABELS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
