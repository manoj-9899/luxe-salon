import Link from "next/link";
import type { CustomerProfile } from "@/lib/admin/customer-types";
import { LEAD_TYPE_LABELS } from "@/lib/admin/customer-types";
import { formatLeadDate } from "@/components/admin/lead-format";

export function CustomersList({ customers }: { customers: CustomerProfile[] }) {
  if (customers.length === 0) {
    return (
      <p className="p-10 text-center text-warm-muted text-sm bg-white border border-warm-300/30 rounded-sm">
        No customers yet. They will appear here when someone submits a form on your website.
      </p>
    );
  }

  return (
    <>
      {/* Desktop table */}
      <div className="hidden md:block bg-white border border-warm-300/30 rounded-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px] text-left text-sm">
            <thead className="bg-warm-100/50 text-[10px] uppercase tracking-widest text-warm-muted">
              <tr>
                <th className="p-4 font-semibold">Name</th>
                <th className="p-4 font-semibold">Phone</th>
                <th className="p-4 font-semibold">Email</th>
                <th className="p-4 font-semibold">Inquiries</th>
                <th className="p-4 font-semibold">Last inquiry</th>
                <th className="p-4 font-semibold">Types</th>
                <th className="p-4 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {customers.map((customer) => (
                <tr
                  key={customer.key}
                  className="border-t border-warm-300/20 hover:bg-warm-100/30"
                >
                  <td className="p-4">
                    <Link
                      href={`/admin/customers/${encodeURIComponent(customer.key)}`}
                      className="font-medium text-warm-900 hover:text-gold-text"
                    >
                      {customer.name}
                    </Link>
                  </td>
                  <td className="p-4 text-warm-muted">{customer.phone}</td>
                  <td className="p-4 text-warm-muted">{customer.email ?? "—"}</td>
                  <td className="p-4 tabular-nums">{customer.totalInquiries}</td>
                  <td className="p-4 text-xs text-warm-muted whitespace-nowrap">
                    {formatLeadDate(customer.lastInquiryAt)}
                  </td>
                  <td className="p-4">
                    <div className="flex flex-wrap gap-1">
                      {customer.leadTypes.map((type) => (
                        <span
                          key={type}
                          className="text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded-sm bg-gold/10 text-gold-text"
                        >
                          {LEAD_TYPE_LABELS[type]}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="text-xs capitalize text-warm-700">{customer.currentStatus}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile cards */}
      <div className="md:hidden space-y-3">
        {customers.map((customer) => (
          <Link
            key={customer.key}
            href={`/admin/customers/${encodeURIComponent(customer.key)}`}
            className="block bg-white border border-warm-300/30 rounded-sm p-4 hover:border-gold/40 transition-colors"
          >
            <div className="flex items-start justify-between gap-2">
              <p className="font-medium text-warm-900">{customer.name}</p>
              <span className="text-xs capitalize text-warm-muted shrink-0">
                {customer.currentStatus}
              </span>
            </div>
            <p className="text-sm text-warm-muted mt-1">{customer.phone}</p>
            {customer.email && (
              <p className="text-xs text-warm-muted mt-0.5 truncate">{customer.email}</p>
            )}
            <div className="flex flex-wrap items-center gap-2 mt-3 text-xs text-warm-muted">
              <span>{customer.totalInquiries} inquiries</span>
              <span>·</span>
              <span>{formatLeadDate(customer.lastInquiryAt)}</span>
            </div>
            <div className="flex flex-wrap gap-1 mt-2">
              {customer.leadTypes.map((type) => (
                <span
                  key={type}
                  className="text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded-sm bg-gold/10 text-gold-text"
                >
                  {LEAD_TYPE_LABELS[type]}
                </span>
              ))}
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
