"use client";

import Link from "next/link";
import { AdminCard } from "@/components/admin/admin-card";
import { AdminEmptyState } from "@/components/admin/admin-empty-state";
import { AdminTable } from "@/components/admin/admin-table";
import { DeleteConfirmDialog } from "@/components/admin/delete-confirm-dialog";
import { formatInr, formatLeadDate } from "@/components/admin/lead-format";
import { SERVICE_CATEGORY_LABELS } from "@/lib/content/mappers";
import { formatDurationLabel } from "@/lib/content/types";
import type { ServiceAdminRow } from "@/lib/admin/services-cms";

export function ServicesList({
  items,
  page,
  totalPages,
  searchParams,
}: {
  items: ServiceAdminRow[];
  page: number;
  totalPages: number;
  searchParams: Record<string, string | undefined>;
}) {
  const qs = (patch: Record<string, string | undefined>) => {
    const p = new URLSearchParams();
    const merged = { ...searchParams, ...patch };
    for (const [k, v] of Object.entries(merged)) {
      if (v) p.set(k, v);
    }
    const s = p.toString();
    return s ? `?${s}` : "";
  };

  if (items.length === 0) {
    return <AdminEmptyState message="No services match your filters." />;
  }

  return (
    <>
      <AdminCard className="hidden md:block overflow-hidden">
        <AdminTable
          headers={["Name", "Category", "Price", "Duration", "Status", "Updated", ""]}
          minWidth={900}
        >
          {items.map((s) => (
            <tr key={s.id} className="border-t border-warm-300/20 hover:bg-warm-100/30">
              <td className="p-4">
                <Link
                  href={`/admin/services/${s.id}/edit`}
                  className="font-medium text-warm-900 hover:text-gold-text"
                >
                  {s.name}
                </Link>
                {s.isFeatured && (
                  <span className="ml-2 text-[10px] uppercase tracking-wider text-gold-text">
                    Featured
                  </span>
                )}
              </td>
              <td className="p-4 text-sm capitalize">{SERVICE_CATEGORY_LABELS[s.category]}</td>
              <td className="p-4 text-sm tabular-nums">{formatInr(s.priceInr)}</td>
              <td className="p-4 text-sm">{formatDurationLabel(s.durationMinutes)}</td>
              <td className="p-4 text-xs capitalize">{s.status}</td>
              <td className="p-4 text-xs text-warm-muted whitespace-nowrap">
                {formatLeadDate(s.updatedAt)}
              </td>
              <td className="p-4">
                <DeleteConfirmDialog
                  title="Deactivate service?"
                  description="The service will be hidden from the website. Historical bookings are preserved."
                  triggerLabel="Hide"
                  onConfirm={async () => {
                    await fetch(`/api/admin/services/${s.id}`, { method: "DELETE" });
                    window.location.reload();
                  }}
                />
              </td>
            </tr>
          ))}
        </AdminTable>
      </AdminCard>

      <div className="md:hidden space-y-3">
        {items.map((s) => (
          <AdminCard key={s.id} className="p-4">
            <Link
              href={`/admin/services/${s.id}/edit`}
              className="font-medium text-warm-900 hover:text-gold-text"
            >
              {s.name}
            </Link>
            <p className="text-sm text-warm-muted mt-1">
              {SERVICE_CATEGORY_LABELS[s.category]} · {formatInr(s.priceInr)}
            </p>
            <p className="text-xs text-warm-muted mt-2 capitalize">{s.status}</p>
            <div className="mt-3">
              <DeleteConfirmDialog
                title="Hide this service?"
                description="The service will be hidden from the website. Historical bookings are preserved."
                triggerLabel="Hide"
                onConfirm={async () => {
                  const res = await fetch(`/api/admin/services/${s.id}`, { method: "DELETE" });
                  const json = await res.json();
                  if (!res.ok || !json.success) {
                    throw new Error(json.error?.message ?? "Could not hide service");
                  }
                  window.location.reload();
                }}
              />
            </div>
          </AdminCard>
        ))}
      </div>

      {totalPages > 1 && (
        <div className="flex justify-center gap-2 mt-6">
          {page > 1 && (
            <Link
              href={`/admin/services${qs({ page: String(page - 1) })}`}
              className="text-sm text-gold-text hover:underline px-3 py-1"
            >
              Previous
            </Link>
          )}
          <span className="text-sm text-warm-muted px-3 py-1">
            Page {page} of {totalPages}
          </span>
          {page < totalPages && (
            <Link
              href={`/admin/services${qs({ page: String(page + 1) })}`}
              className="text-sm text-gold-text hover:underline px-3 py-1"
            >
              Next
            </Link>
          )}
        </div>
      )}
    </>
  );
}
