"use client";

import { useState } from "react";
import type { Database } from "@/lib/supabase/types";
import { StatusSelect, formatLeadDate, formatInr } from "@/components/admin/lead-utils";
import { ContactActions } from "@/components/admin/contact-actions";
import type { LeadCounts } from "@/lib/admin/leads";
import { bridalPackages } from "@/data/bridal";

type Appointment = Database["public"]["Tables"]["appointments"]["Row"];
type Contact = Database["public"]["Tables"]["contact_submissions"]["Row"];
type Bridal = Database["public"]["Tables"]["bridal_inquiries"]["Row"];
type Service = Database["public"]["Tables"]["service_inquiries"]["Row"];

type Tab = "appointments" | "contact" | "bridal" | "service";

const packageLabel = (id: string) =>
  bridalPackages.find((p) => p.id === id)?.name ?? id.replace("_", " ");

function LeadMobileCard({ children }: { children: React.ReactNode }) {
  return (
    <div className="border-t border-warm-300/20 p-4 space-y-3 first:border-t-0">{children}</div>
  );
}

export function LeadsDashboard({
  counts,
  appointments,
  contact,
  bridal,
  service,
}: {
  counts: LeadCounts;
  appointments: Appointment[];
  contact: Contact[];
  bridal: Bridal[];
  service: Service[];
}) {
  const [tab, setTab] = useState<Tab>("appointments");

  const tabs: { id: Tab; label: string; count: number }[] = [
    { id: "appointments", label: "Bookings", count: counts.appointments },
    { id: "contact", label: "Contact", count: counts.contact },
    { id: "bridal", label: "Bridal", count: counts.bridal },
    { id: "service", label: "Service inquiries", count: counts.service },
  ];

  return (
    <div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`rounded-sm border p-4 text-left transition-colors min-h-[72px] ${
              tab === t.id
                ? "border-gold bg-gold/10"
                : "border-warm-300/30 bg-white hover:border-gold/40"
            }`}
          >
            <p className="text-2xl font-display text-warm-900">{t.count}</p>
            <p className="text-xs text-warm-muted uppercase tracking-wider mt-1">{t.label}</p>
          </button>
        ))}
      </div>

      {counts.pending > 0 && (
        <p className="text-sm text-warm-700 mb-6 bg-gold/10 border border-gold/25 rounded-sm px-4 py-3">
          <strong>{counts.pending}</strong> lead{counts.pending === 1 ? "" : "s"} awaiting follow-up
        </p>
      )}

      <div className="bg-white border border-warm-300/30 rounded-sm overflow-hidden">
        {tab === "appointments" &&
          (appointments.length === 0 ? (
            <LeadEmpty message="No booking requests yet." />
          ) : (
            <>
              <LeadTable
              headers={["Received", "Customer", "Service", "When", "Status", "Actions"]}
              rows={appointments.map((row) => (
                <tr key={row.id} className="border-t border-warm-300/20 hover:bg-warm-100/30">
                  <td className="p-4 text-xs text-warm-muted whitespace-nowrap">
                    {formatLeadDate(row.created_at)}
                  </td>
                  <td className="p-4">
                    <p className="font-medium text-warm-900">{row.customer_name}</p>
                    <p className="text-sm text-warm-muted">{row.customer_phone}</p>
                    {row.customer_email && (
                      <a
                        href={`mailto:${row.customer_email}`}
                        className="text-xs text-gold-text hover:underline"
                      >
                        {row.customer_email}
                      </a>
                    )}
                  </td>
                  <td className="p-4 text-sm">
                    <p className="font-medium">{row.service_name}</p>
                    <p className="text-warm-muted text-xs capitalize">{row.service_category}</p>
                    <p className="text-gold-text text-xs mt-1">{formatInr(row.service_price_inr)}</p>
                  </td>
                  <td className="p-4 text-sm whitespace-nowrap">
                    {row.preferred_date}
                    <br />
                    <span className="text-warm-muted">{row.preferred_time}</span>
                  </td>
                  <td className="p-4">
                    <StatusSelect type="appointments" id={row.id} value={row.status} />
                  </td>
                  <td className="p-4">
                    <ContactActions name={row.customer_name} phone={row.customer_phone} />
                  </td>
                </tr>
              ))}
            />
            <div className="md:hidden divide-y divide-warm-300/20">
              {appointments.map((row) => (
                <LeadMobileCard key={row.id}>
                  <div className="flex justify-between gap-2 text-xs text-warm-muted">
                    <span>{formatLeadDate(row.created_at)}</span>
                    <span>
                      {row.preferred_date} · {row.preferred_time}
                    </span>
                  </div>
                  <div>
                    <p className="font-medium text-warm-900">{row.customer_name}</p>
                    <p className="text-sm text-warm-muted">{row.customer_phone}</p>
                  </div>
                  <div className="text-sm">
                    <p className="font-medium">{row.service_name}</p>
                    <p className="text-warm-muted text-xs capitalize">{row.service_category}</p>
                    <p className="text-gold-text text-xs mt-1">{formatInr(row.service_price_inr)}</p>
                  </div>
                  <StatusSelect type="appointments" id={row.id} value={row.status} />
                  <ContactActions name={row.customer_name} phone={row.customer_phone} />
                </LeadMobileCard>
              ))}
            </div>
            </>
          ))}

        {tab === "contact" &&
          (contact.length === 0 ? (
            <LeadEmpty message="No contact messages yet." />
          ) : (
            <>
              <LeadTable
              headers={["Received", "Customer", "Interest", "Message", "Status", "Actions"]}
              rows={contact.map((row) => (
                <tr key={row.id} className="border-t border-warm-300/20 hover:bg-warm-100/30">
                  <td className="p-4 text-xs text-warm-muted whitespace-nowrap">
                    {formatLeadDate(row.created_at)}
                  </td>
                  <td className="p-4">
                    <p className="font-medium">{row.name}</p>
                    <p className="text-sm text-warm-muted">{row.phone}</p>
                  </td>
                  <td className="p-4 text-sm capitalize">{row.service_interest}</td>
                  <td className="p-4 text-sm text-warm-700 max-w-xs">{row.message ?? "—"}</td>
                  <td className="p-4">
                    <StatusSelect type="contact" id={row.id} value={row.status} />
                  </td>
                  <td className="p-4">
                    <ContactActions name={row.name} phone={row.phone} />
                  </td>
                </tr>
              ))}
            />
            <div className="md:hidden divide-y divide-warm-300/20">
              {contact.map((row) => (
                <LeadMobileCard key={row.id}>
                  <p className="text-xs text-warm-muted">{formatLeadDate(row.created_at)}</p>
                  <div>
                    <p className="font-medium text-warm-900">{row.name}</p>
                    <p className="text-sm text-warm-muted">{row.phone}</p>
                  </div>
                  <p className="text-sm capitalize">
                    Interest: <span className="text-warm-700">{row.service_interest}</span>
                  </p>
                  {row.message && <p className="text-sm text-warm-700">{row.message}</p>}
                  <StatusSelect type="contact" id={row.id} value={row.status} />
                  <ContactActions name={row.name} phone={row.phone} />
                </LeadMobileCard>
              ))}
            </div>
            </>
          ))}

        {tab === "bridal" &&
          (bridal.length === 0 ? (
            <LeadEmpty message="No bridal inquiries yet." />
          ) : (
            <>
              <LeadTable
              headers={["Received", "Customer", "Wedding", "Package", "Status", "Actions"]}
              rows={bridal.map((row) => (
                <tr key={row.id} className="border-t border-warm-300/20 hover:bg-warm-100/30">
                  <td className="p-4 text-xs text-warm-muted whitespace-nowrap">
                    {formatLeadDate(row.created_at)}
                  </td>
                  <td className="p-4">
                    <p className="font-medium">{row.name}</p>
                    <p className="text-sm text-warm-muted">{row.phone}</p>
                  </td>
                  <td className="p-4 text-sm">
                    {row.wedding_date}
                    <br />
                    <span className="text-warm-muted text-xs capitalize">{row.event_type}</span>
                  </td>
                  <td className="p-4 text-sm">{packageLabel(row.package_interest)}</td>
                  <td className="p-4">
                    <StatusSelect type="bridal" id={row.id} value={row.status} />
                  </td>
                  <td className="p-4">
                    <ContactActions
                      name={row.name}
                      phone={row.phone}
                      whatsappText={`Hi ${row.name}, thank you for your bridal inquiry at Luxe Studio.`}
                    />
                  </td>
                </tr>
              ))}
            />
            <div className="md:hidden divide-y divide-warm-300/20">
              {bridal.map((row) => (
                <LeadMobileCard key={row.id}>
                  <p className="text-xs text-warm-muted">{formatLeadDate(row.created_at)}</p>
                  <div>
                    <p className="font-medium text-warm-900">{row.name}</p>
                    <p className="text-sm text-warm-muted">{row.phone}</p>
                  </div>
                  <p className="text-sm">
                    {row.wedding_date}{" "}
                    <span className="text-warm-muted capitalize">({row.event_type})</span>
                  </p>
                  <p className="text-sm">{packageLabel(row.package_interest)}</p>
                  <StatusSelect type="bridal" id={row.id} value={row.status} />
                  <ContactActions
                    name={row.name}
                    phone={row.phone}
                    whatsappText={`Hi ${row.name}, thank you for your bridal inquiry at Luxe Studio.`}
                  />
                </LeadMobileCard>
              ))}
            </div>
            </>
          ))}

        {tab === "service" &&
          (service.length === 0 ? (
            <LeadEmpty message="No service inquiries yet." />
          ) : (
            <>
              <LeadTable
              headers={["Received", "Customer", "Service", "Message", "Status", "Actions"]}
              rows={service.map((row) => (
                <tr key={row.id} className="border-t border-warm-300/20 hover:bg-warm-100/30">
                  <td className="p-4 text-xs text-warm-muted whitespace-nowrap">
                    {formatLeadDate(row.created_at)}
                  </td>
                  <td className="p-4">
                    <p className="font-medium">{row.name}</p>
                    <p className="text-sm text-warm-muted">{row.phone}</p>
                  </td>
                  <td className="p-4 text-sm">
                    <p className="font-medium">{row.service_name}</p>
                    {row.preferred_date && (
                      <p className="text-xs text-warm-muted">Pref: {row.preferred_date}</p>
                    )}
                  </td>
                  <td className="p-4 text-sm text-warm-700 max-w-xs line-clamp-3">{row.message}</td>
                  <td className="p-4">
                    <StatusSelect type="service" id={row.id} value={row.status} />
                  </td>
                  <td className="p-4">
                    <ContactActions name={row.name} phone={row.phone} />
                  </td>
                </tr>
              ))}
            />
            <div className="md:hidden divide-y divide-warm-300/20">
              {service.map((row) => (
                <LeadMobileCard key={row.id}>
                  <p className="text-xs text-warm-muted">{formatLeadDate(row.created_at)}</p>
                  <div>
                    <p className="font-medium text-warm-900">{row.name}</p>
                    <p className="text-sm text-warm-muted">{row.phone}</p>
                  </div>
                  <p className="text-sm font-medium">{row.service_name}</p>
                  {row.preferred_date && (
                    <p className="text-xs text-warm-muted">Preferred: {row.preferred_date}</p>
                  )}
                  {row.message && <p className="text-sm text-warm-700">{row.message}</p>}
                  <StatusSelect type="service" id={row.id} value={row.status} />
                  <ContactActions name={row.name} phone={row.phone} />
                </LeadMobileCard>
              ))}
            </div>
            </>
          ))}
      </div>
    </div>
  );
}

function LeadEmpty({ message }: { message: string }) {
  return <p className="p-10 text-center text-warm-muted text-sm">{message}</p>;
}

function LeadTable({
  headers,
  rows,
}: {
  headers: string[];
  rows: React.ReactNode[];
}) {
  if (rows.length === 0) return null;

  return (
    <div className="hidden md:block overflow-x-auto">
      <table className="w-full min-w-[720px] text-left text-sm">
        <thead className="bg-warm-100/50 text-[10px] uppercase tracking-widest text-warm-muted">
          <tr>
            {headers.map((h) => (
              <th key={h} className="p-4 font-semibold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>{rows}</tbody>
      </table>
    </div>
  );
}
