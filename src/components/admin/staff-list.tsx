"use client";

import Image from "next/image";
import Link from "next/link";
import { AdminCard } from "@/components/admin/admin-card";
import { AdminEmptyState } from "@/components/admin/admin-empty-state";
import { AdminTable } from "@/components/admin/admin-table";
import { DeleteConfirmDialog } from "@/components/admin/delete-confirm-dialog";
import { formatLeadDate } from "@/components/admin/lead-format";
import { STAFF_ROLE_LABELS } from "@/lib/content/mappers";
import type { StaffAdminRow } from "@/lib/admin/staff-cms";

export function StaffList({
  items,
  page,
  totalPages,
  searchParams,
}: {
  items: StaffAdminRow[];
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
    return <AdminEmptyState message="No staff members match your filters." />;
  }

  return (
    <>
      <AdminCard className="hidden md:block overflow-hidden">
        <AdminTable
          headers={["Photo", "Name", "Role", "Experience", "Specializations", "Status", "Updated", ""]}
          minWidth={1000}
        >
          {items.map((s) => (
            <tr key={s.id} className="border-t border-warm-300/20 hover:bg-warm-100/30">
              <td className="p-4">
                <div className="relative w-10 h-10 rounded-sm overflow-hidden bg-warm-100">
                  <Image src={s.photoUrl} alt="" fill className="object-cover" sizes="40px" />
                </div>
              </td>
              <td className="p-4">
                <Link
                  href={`/admin/staff/${s.id}/edit`}
                  className="font-medium text-warm-900 hover:text-gold-text"
                >
                  {s.fullName}
                </Link>
                {s.isFeatured && (
                  <span className="ml-2 text-[10px] uppercase tracking-wider text-gold-text">
                    Featured
                  </span>
                )}
              </td>
              <td className="p-4 text-sm">{STAFF_ROLE_LABELS[s.role]}</td>
              <td className="p-4 text-sm tabular-nums">{s.experienceYears} yrs</td>
              <td className="p-4 text-sm text-warm-muted max-w-[180px] truncate">
                {s.specializations.join(", ") || "—"}
              </td>
              <td className="p-4">
                <span
                  className={`text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-sm border ${
                    s.status === "active"
                      ? "border-success/30 text-success bg-success/5"
                      : "border-warm-300/50 text-warm-muted"
                  }`}
                >
                  {s.status}
                </span>
              </td>
              <td className="p-4 text-sm text-warm-muted">{formatLeadDate(s.updatedAt)}</td>
              <td className="p-4 text-right">
                <div className="flex justify-end gap-2">
                  <Link
                    href={`/admin/staff/${s.id}/edit`}
                    className="text-xs text-gold-text hover:underline"
                  >
                    Edit
                  </Link>
                  {s.status === "active" && (
                    <DeleteConfirmDialog
                      title="Hide staff member?"
                      description={`${s.fullName} will be hidden from the public site.`}
                      triggerLabel="Hide"
                      onConfirm={async () => {
                        const res = await fetch(`/api/admin/staff/${s.id}`, { method: "DELETE" });
                        const json = await res.json();
                        if (!res.ok || !json.success) {
                          throw new Error(json.error?.message ?? "Could not hide staff member");
                        }
                        window.location.reload();
                      }}
                    />
                  )}
                </div>
              </td>
            </tr>
          ))}
        </AdminTable>
      </AdminCard>

      <div className="md:hidden space-y-3">
        {items.map((s) => (
          <AdminCard key={s.id} className="p-4">
            <div className="flex gap-3">
              <div className="relative w-14 h-14 rounded-sm overflow-hidden shrink-0 bg-warm-100">
                <Image src={s.photoUrl} alt="" fill className="object-cover" sizes="56px" />
              </div>
              <div className="min-w-0 flex-1">
                <Link
                  href={`/admin/staff/${s.id}/edit`}
                  className="font-medium text-warm-900 hover:text-gold-text"
                >
                  {s.fullName}
                </Link>
                <p className="text-xs text-warm-muted mt-0.5">{STAFF_ROLE_LABELS[s.role]}</p>
                <p className="text-xs text-warm-muted">{s.experienceYears} years</p>
                <p className="text-xs text-warm-muted capitalize mt-1">{s.status}</p>
              </div>
            </div>
            <div className="flex gap-3 mt-3 pt-3 border-t border-warm-300/20">
              <Link
                href={`/admin/staff/${s.id}/edit`}
                className="text-xs text-gold-text hover:underline"
              >
                Edit
              </Link>
              {s.status === "active" && (
                <DeleteConfirmDialog
                  title="Hide staff member?"
                  description={`${s.fullName} will be hidden from the public site.`}
                  triggerLabel="Hide"
                  onConfirm={async () => {
                    const res = await fetch(`/api/admin/staff/${s.id}`, { method: "DELETE" });
                    const json = await res.json();
                    if (!res.ok || !json.success) {
                      throw new Error(json.error?.message ?? "Could not hide staff member");
                    }
                    window.location.reload();
                  }}
                />
              )}
            </div>
          </AdminCard>
        ))}
      </div>

      {totalPages > 1 && (
        <div className="flex justify-center gap-4 mt-8 text-sm">
          {page > 1 && (
            <Link href={`/admin/staff${qs({ page: String(page - 1) })}`} className="text-gold-text">
              ← Previous
            </Link>
          )}
          <span className="text-warm-muted">
            Page {page} of {totalPages}
          </span>
          {page < totalPages && (
            <Link href={`/admin/staff${qs({ page: String(page + 1) })}`} className="text-gold-text">
              Next →
            </Link>
          )}
        </div>
      )}
    </>
  );
}
