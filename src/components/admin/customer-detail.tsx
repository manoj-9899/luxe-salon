import Link from "next/link";
import type { CustomerProfile } from "@/lib/admin/customer-types";
import { LEAD_TYPE_LABELS } from "@/lib/admin/customer-types";
import { ActivityTimeline } from "@/components/admin/activity-timeline";
import { formatLeadDate, phoneLink, whatsappLink } from "@/components/admin/lead-format";

function StatusBadge({ status }: { status: string }) {
  return (
    <span className="text-xs capitalize px-2 py-0.5 rounded-sm border border-warm-300/40 bg-warm-100/50 text-warm-700">
      {status}
    </span>
  );
}

function InquirySection({
  title,
  activities,
}: {
  title: string;
  activities: CustomerProfile["activities"];
}) {
  if (activities.length === 0) return null;

  return (
    <section className="bg-white border border-warm-300/30 rounded-sm p-6">
      <h2 className="text-sm font-semibold uppercase tracking-widest text-warm-muted mb-4">
        {title} ({activities.length})
      </h2>
      <ul className="space-y-3">
        {activities.map((a) => (
          <li
            key={a.id}
            className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-t border-warm-300/20 pt-3 first:border-0 first:pt-0"
          >
            <div>
              <p className="text-sm font-medium text-warm-900">{a.summary}</p>
              {a.detail && <p className="text-xs text-warm-muted mt-0.5">{a.detail}</p>}
              <p className="text-xs text-warm-muted mt-1">{formatLeadDate(a.createdAt)}</p>
            </div>
            <StatusBadge status={a.status} />
          </li>
        ))}
      </ul>
    </section>
  );
}

export function CustomerDetail({ customer }: { customer: CustomerProfile }) {
  const bookings = customer.activities.filter((a) => a.type === "appointments");
  const contact = customer.activities.filter((a) => a.type === "contact");
  const bridal = customer.activities.filter((a) => a.type === "bridal");
  const service = customer.activities.filter((a) => a.type === "service");

  return (
    <div className="space-y-6">
      <div className="bg-white border border-warm-300/30 rounded-sm p-6">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl text-warm-900">{customer.name}</h1>
            <p className="text-sm text-warm-muted mt-1">
              {customer.totalInquiries} inquiry{customer.totalInquiries === 1 ? "" : "ies"} · Last
              active {formatLeadDate(customer.lastInquiryAt)}
            </p>
          </div>
          <StatusBadge status={customer.currentStatus} />
        </div>

        <dl className="grid sm:grid-cols-2 gap-4 mt-6 text-sm">
          <div>
            <dt className="text-warm-muted text-xs uppercase tracking-wider">Phone</dt>
            <dd className="mt-1">
              <a href={phoneLink(customer.phone)} className="text-gold-text hover:underline">
                {customer.phone}
              </a>
            </dd>
          </div>
          {customer.email && (
            <div>
              <dt className="text-warm-muted text-xs uppercase tracking-wider">Email</dt>
              <dd className="mt-1">
                <a href={`mailto:${customer.email}`} className="text-gold-text hover:underline">
                  {customer.email}
                </a>
              </dd>
            </div>
          )}
          <div>
            <dt className="text-warm-muted text-xs uppercase tracking-wider">Lead types</dt>
            <dd className="mt-1 flex flex-wrap gap-1.5">
              {customer.leadTypes.map((type) => (
                <span
                  key={type}
                  className="text-xs px-2 py-0.5 rounded-sm bg-gold/10 text-gold-text border border-gold/25"
                >
                  {LEAD_TYPE_LABELS[type]}
                </span>
              ))}
            </dd>
          </div>
        </dl>

        <div className="flex flex-wrap gap-4 mt-6 pt-6 border-t border-warm-300/20">
          <a href={phoneLink(customer.phone)} className="text-sm text-gold-text hover:underline">
            Call
          </a>
          <a
            href={whatsappLink(customer.phone, `Hi ${customer.name}, this is Luxe Studio.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-gold-text hover:underline"
          >
            WhatsApp
          </a>
          <Link href="/admin/leads" className="text-sm text-warm-muted hover:text-gold-text">
            Update status in Leads →
          </Link>
        </div>
      </div>

      <section className="bg-white border border-warm-300/30 rounded-sm p-6">
        <h2 className="text-sm font-semibold uppercase tracking-widest text-warm-muted mb-4">
          Activity timeline
        </h2>
        <ActivityTimeline activities={customer.activities} />
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <InquirySection title="Appointments" activities={bookings} />
        <InquirySection title="Contact inquiries" activities={contact} />
        <InquirySection title="Bridal inquiries" activities={bridal} />
        <InquirySection title="Service inquiries" activities={service} />
      </div>
    </div>
  );
}
