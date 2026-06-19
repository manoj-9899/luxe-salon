import type { SubmissionStatus } from "@/lib/supabase/types";
import type { LeadType } from "@/lib/admin/leads";

export type ActivityLeadType = LeadType;

export const LEAD_TYPE_LABELS: Record<ActivityLeadType, string> = {
  appointments: "Booking",
  contact: "Contact",
  bridal: "Bridal",
  service: "Service",
};

export interface ActivityRecord {
  type: ActivityLeadType;
  id: string;
  name: string;
  phone: string;
  email: string | null;
  status: SubmissionStatus;
  createdAt: string;
  summary: string;
  detail?: string;
}

export interface CustomerProfile {
  key: string;
  name: string;
  phone: string;
  email: string | null;
  totalInquiries: number;
  lastInquiryAt: string;
  leadTypes: ActivityLeadType[];
  currentStatus: SubmissionStatus;
  activities: ActivityRecord[];
}

export interface AnalyticsSummary {
  appointments: number;
  contact: number;
  bridal: number;
  service: number;
  customers: number;
  pending: number;
}

export interface ChartBarItem {
  label: string;
  value: number;
}

export interface MonthlyTrendItem {
  month: string;
  label: string;
  total: number;
  booking: number;
  contact: number;
  bridal: number;
  service: number;
}
