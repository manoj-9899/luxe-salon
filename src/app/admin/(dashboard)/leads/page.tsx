import type { Metadata } from "next";
import { LeadsDashboard } from "@/components/admin/leads-dashboard";
import { isAdminConfigured } from "@/lib/admin/auth";
import {
  fetchAppointments,
  fetchBridalInquiries,
  fetchContactSubmissions,
  fetchLeadCounts,
  fetchServiceInquiries,
} from "@/lib/admin/leads";

export const metadata: Metadata = {
  title: "Leads",
  robots: { index: false, follow: false },
};

export default async function AdminLeadsPage() {
  if (!isAdminConfigured()) {
    return (
      <div className="max-w-lg">
        <h1 className="font-display text-2xl text-warm-900 mb-3">Setup required</h1>
        <p className="text-sm text-warm-muted leading-relaxed">
          Add <code className="text-xs bg-warm-100 px-1 py-0.5 rounded">ADMIN_PASSWORD</code> to
          your environment variables, then restart the app.
        </p>
      </div>
    );
  }

  const [counts, appointments, contact, bridal, service] = await Promise.all([
    fetchLeadCounts(),
    fetchAppointments(),
    fetchContactSubmissions(),
    fetchBridalInquiries(),
    fetchServiceInquiries(),
  ]);

  return (
    <>
      <div className="mb-8">
        <h1 className="font-display text-3xl text-warm-900">Client inquiries</h1>
        <p className="text-sm text-warm-muted mt-2">
          Bookings, contact messages, and bridal leads from your website. Use the{" "}
          <strong className="text-warm-700 font-medium">Status</strong> dropdown on each row to
          mark leads as contacted, confirmed, or completed.
        </p>
      </div>
      <LeadsDashboard
        counts={counts}
        appointments={appointments}
        contact={contact}
        bridal={bridal}
        service={service}
      />
    </>
  );
}
