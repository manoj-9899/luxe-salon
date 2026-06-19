"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ImageUploadField } from "@/components/admin/image-upload-field";
import { DeleteConfirmDialog } from "@/components/admin/delete-confirm-dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { GALLERY_CATEGORY_LABELS } from "@/lib/content/mappers";
import type { GalleryAdminRow } from "@/lib/admin/gallery-cms";
import type { GalleryCategory, ContentStatus } from "@/lib/supabase/types";
import { formatLeadDate } from "@/components/admin/lead-format";
import { adminInputClassFlat } from "@/components/admin/admin-input-class";

const CATEGORIES = Object.keys(GALLERY_CATEGORY_LABELS) as GalleryCategory[];

export function GalleryForm({
  initial,
  mode,
}: {
  initial?: GalleryAdminRow;
  mode: "create" | "edit";
}) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [title, setTitle] = useState(initial?.title ?? "");
  const [description, setDescription] = useState(initial?.description ?? "");
  const [category, setCategory] = useState<GalleryCategory>(initial?.category ?? "hair");
  const [imageUrl, setImageUrl] = useState(initial?.imageUrl ?? "");
  const [storagePath, setStoragePath] = useState<string | null>(initial?.storagePath ?? null);
  const [isFeatured, setIsFeatured] = useState(initial?.isFeatured ?? false);
  const [status, setStatus] = useState<ContentStatus>(initial?.status ?? "active");
  const [sortOrder, setSortOrder] = useState(String(initial?.sortOrder ?? 0));

  const handleImageChange = (url: string, path?: string | null) => {
    setImageUrl(url);
    if (path !== undefined) setStoragePath(path);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);

    const body = {
      title: title.trim(),
      description: description.trim() || null,
      category,
      imageUrl: imageUrl.trim(),
      storagePath,
      isFeatured,
      sortOrder: Number(sortOrder),
      status,
    };

    const url =
      mode === "create" ? "/api/admin/gallery" : `/api/admin/gallery/${initial!.id}`;
    const method = mode === "create" ? "POST" : "PATCH";

    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        setError(json.error?.message ?? "Could not save");
        return;
      }
      router.push("/admin/gallery");
      router.refresh();
    } catch {
      setError("Could not save");
    } finally {
      setSaving(false);
    }
  };

  const handleReorder = async (direction: "up" | "down") => {
    if (!initial) return;
    await fetch(`/api/admin/gallery/${initial.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ reorder: direction }),
    });
    router.refresh();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl">
      {initial && (
        <p className="text-xs text-warm-muted">
          Uploaded {formatLeadDate(initial.createdAt)}
        </p>
      )}

      <ImageUploadField
        label="Image"
        value={imageUrl}
        folder="gallery"
        onChange={handleImageChange}
      />

      <div className="space-y-2">
        <Label className="text-xs uppercase tracking-wider text-warm-muted">Title</Label>
        <input
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className={adminInputClassFlat}
        />
      </div>

      <div className="space-y-2">
        <Label className="text-xs uppercase tracking-wider text-warm-muted">Description</Label>
        <textarea
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className={adminInputClassFlat}
        />
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label className="text-xs uppercase tracking-wider text-warm-muted">Category</Label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as GalleryCategory)}
            className={adminInputClassFlat}
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {GALLERY_CATEGORY_LABELS[c]}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-2">
          <Label className="text-xs uppercase tracking-wider text-warm-muted">Sort order</Label>
          <input
            type="number"
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            className={adminInputClassFlat}
          />
        </div>
      </div>

      <label className="flex items-center gap-2 text-sm text-warm-700">
        <input
          type="checkbox"
          checked={isFeatured}
          onChange={(e) => setIsFeatured(e.target.checked)}
          className="rounded border-warm-300"
        />
        Featured on homepage
      </label>

      <label className="flex items-center gap-2 text-sm text-warm-700">
        <input
          type="checkbox"
          checked={status === "active"}
          onChange={(e) => setStatus(e.target.checked ? "active" : "inactive")}
          className="rounded border-warm-300"
        />
        Visible on website
      </label>

      {mode === "edit" && (
        <div className="flex gap-2">
          <Button type="button" variant="secondary" size="sm" onClick={() => handleReorder("up")}>
            Move up
          </Button>
          <Button type="button" variant="secondary" size="sm" onClick={() => handleReorder("down")}>
            Move down
          </Button>
        </div>
      )}

      {error && (
        <p className="text-sm text-error" role="alert">
          {error}
        </p>
      )}

      <div className="flex flex-wrap gap-3 pt-4 border-t border-warm-300/20">
        <Button type="submit" disabled={saving || !imageUrl}>
          {saving ? "Saving…" : mode === "create" ? "Add to gallery" : "Save changes"}
        </Button>
        <Button type="button" variant="secondary" asChild>
          <Link href="/admin/gallery">Cancel</Link>
        </Button>
        {mode === "edit" && initial && (
          <DeleteConfirmDialog
            title="Delete this image?"
            description="This permanently removes the image from your gallery and storage. This cannot be undone."
            triggerLabel="Delete image"
            triggerClassName="text-xs text-error hover:underline ml-auto"
            onConfirm={async () => {
              const res = await fetch(`/api/admin/gallery/${initial.id}`, { method: "DELETE" });
              const json = await res.json();
              if (!res.ok || !json.success) {
                throw new Error(json.error?.message ?? "Delete failed");
              }
              router.push("/admin/gallery");
              router.refresh();
            }}
          />
        )}
      </div>
    </form>
  );
}
