"use client";

import Link from "next/link";
import Image from "next/image";
import { AdminCard } from "@/components/admin/admin-card";
import { AdminEmptyState } from "@/components/admin/admin-empty-state";
import { DeleteConfirmDialog } from "@/components/admin/delete-confirm-dialog";
import { formatLeadDate } from "@/components/admin/lead-format";
import { GALLERY_CATEGORY_LABELS } from "@/lib/content/mappers";
import type { GalleryAdminRow } from "@/lib/admin/gallery-cms";

export function GalleryList({
  items,
  page,
  totalPages,
  searchParams,
}: {
  items: GalleryAdminRow[];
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
    return <AdminEmptyState message="No gallery images match your filters." />;
  }

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {items.map((item) => (
          <AdminCard key={item.id} className="overflow-hidden">
            <Link href={`/admin/gallery/${item.id}/edit`} className="block">
              <div className="relative aspect-[3/4] bg-warm-100">
                <Image
                  src={item.imageUrl}
                  alt={item.title}
                  fill
                  className="object-cover"
                  sizes="(max-width:768px) 50vw, 25vw"
                />
              </div>
            </Link>
            <div className="p-3 space-y-1">
              <Link
                href={`/admin/gallery/${item.id}/edit`}
                className="text-sm font-medium text-warm-900 hover:text-gold-text line-clamp-2"
              >
                {item.title}
              </Link>
              <p className="text-xs text-warm-muted">
                {GALLERY_CATEGORY_LABELS[item.category]}
                {item.isFeatured && " · Featured"}
                {item.status === "inactive" && " · Hidden"}
              </p>
              <p className="text-[10px] text-warm-muted">{formatLeadDate(item.createdAt)}</p>
              <DeleteConfirmDialog
                title="Delete this image?"
                description="This permanently removes the image from your gallery. This cannot be undone."
                triggerLabel="Delete"
                onConfirm={async () => {
                  const res = await fetch(`/api/admin/gallery/${item.id}`, { method: "DELETE" });
                  const json = await res.json();
                  if (!res.ok || !json.success) {
                    throw new Error(json.error?.message ?? "Could not delete image");
                  }
                  window.location.reload();
                }}
              />
            </div>
          </AdminCard>
        ))}
      </div>

      {totalPages > 1 && (
        <div className="flex justify-center gap-2 mt-8">
          {page > 1 && (
            <Link
              href={`/admin/gallery${qs({ page: String(page - 1) })}`}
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
              href={`/admin/gallery${qs({ page: String(page + 1) })}`}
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
