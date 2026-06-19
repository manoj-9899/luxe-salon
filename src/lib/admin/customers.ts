import "server-only";
import { createAdminClient } from "@/lib/supabase/admin";
import type { ActivityRecord, CustomerProfile } from "@/lib/admin/customer-types";
import {
  decodeCustomerKey,
  encodeCustomerKey,
  normalizeEmail,
  normalizePhone,
} from "@/lib/admin/normalize";
import { bridalPackages } from "@/data/bridal";

const packageLabel = (id: string) =>
  bridalPackages.find((p) => p.id === id)?.name ?? id.replace("_", " ");

export async function fetchAllActivityRecords(): Promise<ActivityRecord[]> {
  const supabase = createAdminClient();

  const [appointments, contact, bridal, service] = await Promise.all([
    supabase.from("appointments").select("*").order("created_at", { ascending: false }),
    supabase.from("contact_submissions").select("*").order("created_at", { ascending: false }),
    supabase.from("bridal_inquiries").select("*").order("created_at", { ascending: false }),
    supabase.from("service_inquiries").select("*").order("created_at", { ascending: false }),
  ]);

  if (appointments.error) throw appointments.error;
  if (contact.error) throw contact.error;
  if (bridal.error) throw bridal.error;
  if (service.error) throw service.error;

  const records: ActivityRecord[] = [];

  for (const row of appointments.data ?? []) {
    records.push({
      type: "appointments",
      id: row.id,
      name: row.customer_name,
      phone: row.customer_phone,
      email: row.customer_email,
      status: row.status,
      createdAt: row.created_at,
      summary: row.service_name,
      detail: `${row.preferred_date} at ${row.preferred_time}`,
    });
  }

  for (const row of contact.data ?? []) {
    records.push({
      type: "contact",
      id: row.id,
      name: row.name,
      phone: row.phone,
      email: row.email,
      status: row.status,
      createdAt: row.created_at,
      summary: row.service_interest,
      detail: row.message ?? undefined,
    });
  }

  for (const row of bridal.data ?? []) {
    records.push({
      type: "bridal",
      id: row.id,
      name: row.name,
      phone: row.phone,
      email: row.email,
      status: row.status,
      createdAt: row.created_at,
      summary: packageLabel(row.package_interest),
      detail: `Wedding ${row.wedding_date} · ${row.event_type}`,
    });
  }

  for (const row of service.data ?? []) {
    records.push({
      type: "service",
      id: row.id,
      name: row.name,
      phone: row.phone,
      email: row.email,
      status: row.status,
      createdAt: row.created_at,
      summary: row.service_name,
      detail: row.preferred_date ? `Pref: ${row.preferred_date}` : row.message,
    });
  }

  return records.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

interface CustomerGroup {
  email: string | null;
  phone: string | null;
  activities: ActivityRecord[];
}

/**
 * Deduplicate leads into customer profiles.
 * Email is primary; phone-only groups merge into email groups when phone matches.
 */
export function aggregateCustomers(records: ActivityRecord[]): CustomerProfile[] {
  const emailGroups = new Map<string, CustomerGroup>();
  const phoneOnlyGroups = new Map<string, CustomerGroup>();

  for (const record of records) {
    const email = normalizeEmail(record.email);
    const phone = normalizePhone(record.phone) ?? record.phone;

    if (email) {
      const group = emailGroups.get(email) ?? { email, phone: null, activities: [] };
      group.activities.push(record);
      if (!group.phone && phone) group.phone = phone;
      emailGroups.set(email, group);
    } else {
      const normPhone = normalizePhone(record.phone);
      if (!normPhone) continue;
      const group = phoneOnlyGroups.get(normPhone) ?? {
        email: null,
        phone: normPhone,
        activities: [],
      };
      group.activities.push(record);
      phoneOnlyGroups.set(normPhone, group);
    }
  }

  // Merge phone-only groups into email groups when phone matches
  for (const [phone, phoneGroup] of phoneOnlyGroups) {
    let merged = false;
    for (const emailGroup of emailGroups.values()) {
      if (emailGroup.phone === phone) {
        emailGroup.activities.push(...phoneGroup.activities);
        merged = true;
        break;
      }
    }
    if (!merged) {
      emailGroups.set(`phone:${phone}`, phoneGroup);
    }
  }

  const profiles: CustomerProfile[] = [];

  for (const group of emailGroups.values()) {
    const activities = [...group.activities].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
    if (activities.length === 0) continue;

    const latest = activities[0];
    const name =
      activities.find((a) => a.name.trim())?.name.trim() ?? latest.name;
    const phone =
      group.phone ??
      normalizePhone(latest.phone) ??
      latest.phone;
    const email = group.email;

    const leadTypes = [...new Set(activities.map((a) => a.type))];

    profiles.push({
      key: encodeCustomerKey({ email, phone: normalizePhone(phone) }),
      name,
      phone,
      email,
      totalInquiries: activities.length,
      lastInquiryAt: latest.createdAt,
      leadTypes,
      currentStatus: latest.status,
      activities,
    });
  }

  return profiles.sort(
    (a, b) => new Date(b.lastInquiryAt).getTime() - new Date(a.lastInquiryAt).getTime()
  );
}

export async function listCustomers(): Promise<CustomerProfile[]> {
  const records = await fetchAllActivityRecords();
  return aggregateCustomers(records);
}

export async function getCustomerByKey(customerKey: string): Promise<CustomerProfile | null> {
  const decoded = decodeCustomerKey(customerKey);
  const customers = await listCustomers();

  return (
    customers.find((c) => {
      if (c.key === customerKey) return true;
      if (decoded.type === "email" && c.email === decoded.value) return true;
      if (decoded.type === "phone" && normalizePhone(c.phone) === decoded.value) return true;
      return false;
    }) ?? null
  );
}

export async function countCustomers(): Promise<number> {
  const customers = await listCustomers();
  return customers.length;
}
