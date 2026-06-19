import type { SubmissionStatus } from "@/lib/supabase/types";

export const STATUS_ORDER: SubmissionStatus[] = [
  "pending",
  "reviewed",
  "contacted",
  "confirmed",
  "cancelled",
  "completed",
];

export const STATUS_LABELS: Record<SubmissionStatus, string> = {
  pending: "Pending",
  reviewed: "Reviewed",
  contacted: "Contacted",
  confirmed: "Confirmed",
  cancelled: "Cancelled",
  completed: "Completed",
};

export const STATUS_STYLES: Record<SubmissionStatus, string> = {
  pending: "border-gold/50 bg-gold/10 text-warm-900",
  reviewed: "border-warm-300/60 bg-warm-100/80 text-warm-900",
  contacted: "border-blue-300/50 bg-blue-50 text-blue-900",
  confirmed: "border-success/40 bg-success/10 text-success",
  cancelled: "border-error/30 bg-error/5 text-error",
  completed: "border-success/50 bg-success/15 text-success",
};

/** Compact chip styles for calendar month view */
export const STATUS_CHIP_STYLES: Record<SubmissionStatus, string> = {
  pending: "bg-gold/20 text-warm-900 border-gold/40",
  reviewed: "bg-warm-100 text-warm-800 border-warm-300/50",
  contacted: "bg-blue-50 text-blue-900 border-blue-200",
  confirmed: "bg-success/15 text-success border-success/30",
  cancelled: "bg-error/10 text-error border-error/25",
  completed: "bg-success/20 text-success border-success/40",
};

export const CALENDAR_LEGEND_STATUSES: SubmissionStatus[] = [
  "pending",
  "confirmed",
  "completed",
  "cancelled",
];
