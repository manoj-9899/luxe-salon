import "server-only";
import { createAdminClient } from "@/lib/supabase/admin";
import type { SubmissionStatus } from "@/lib/supabase/types";

export type LeadType =
  | "appointments"
  | "contact"
  | "bridal"
  | "service";

export interface LeadCounts {
  appointments: number;
  contact: number;
  bridal: number;
  service: number;
  pending: number;
}

export async function fetchLeadCounts(): Promise<LeadCounts> {
  const supabase = createAdminClient();

  const [appointments, contact, bridal, service] = await Promise.all([
    supabase.from("appointments").select("id, status", { count: "exact" }),
    supabase.from("contact_submissions").select("id, status", { count: "exact" }),
    supabase.from("bridal_inquiries").select("id, status", { count: "exact" }),
    supabase.from("service_inquiries").select("id, status", { count: "exact" }),
  ]);

  const allRows = [
    ...(appointments.data ?? []),
    ...(contact.data ?? []),
    ...(bridal.data ?? []),
    ...(service.data ?? []),
  ];

  return {
    appointments: appointments.count ?? 0,
    contact: contact.count ?? 0,
    bridal: bridal.count ?? 0,
    service: service.count ?? 0,
    pending: allRows.filter((r) => r.status === "pending").length,
  };
}

export async function fetchAppointments() {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("appointments")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(100);
  if (error) throw error;
  return data;
}

export async function fetchContactSubmissions() {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("contact_submissions")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(100);
  if (error) throw error;
  return data;
}

export async function fetchBridalInquiries() {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("bridal_inquiries")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(100);
  if (error) throw error;
  return data;
}

export async function fetchServiceInquiries() {
  const supabase = createAdminClient();
  const { data, error } = await supabase
    .from("service_inquiries")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(100);
  if (error) throw error;
  return data;
}

const tableMap = {
  appointments: "appointments",
  contact: "contact_submissions",
  bridal: "bridal_inquiries",
  service: "service_inquiries",
} as const;

export async function updateLeadStatus(
  type: LeadType,
  id: string,
  status: SubmissionStatus
) {
  const supabase = createAdminClient();
  const table = tableMap[type];
  const { error } = await supabase.from(table).update({ status }).eq("id", id);
  if (error) throw error;
}
