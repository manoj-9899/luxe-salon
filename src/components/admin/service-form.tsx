"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ImageUploadField } from "@/components/admin/image-upload-field";
import { DeleteConfirmDialog } from "@/components/admin/delete-confirm-dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { SERVICE_CATEGORY_LABELS } from "@/lib/content/mappers";
import type { ServiceAdminRow } from "@/lib/admin/services-cms";
import type { ServiceCategory } from "@/lib/supabase/types";
import { formatLeadDate } from "@/components/admin/lead-format";
import { adminInputClassFlat } from "@/components/admin/admin-input-class";

const CATEGORIES = Object.keys(SERVICE_CATEGORY_LABELS) as ServiceCategory[];

export function ServiceForm({
  initial,
  mode,
}: {
  initial?: ServiceAdminRow;
  mode: "create" | "edit";
}) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [category, setCategory] = useState<ServiceCategory>(initial?.category ?? "hair");
  const [slug, setSlug] = useState(initial?.slug ?? "");
  const [name, setName] = useState(initial?.name ?? "");
  const [shortDescription, setShortDescription] = useState(initial?.shortDescription ?? "");
  const [description, setDescription] = useState(initial?.description ?? "");
  const [priceInr, setPriceInr] = useState(String(initial?.priceInr ?? ""));
  const [durationMinutes, setDurationMinutes] = useState(String(initial?.durationMinutes ?? 60));
  const [imageUrl, setImageUrl] = useState(initial?.imageUrl ?? "");
  const [benefitsText, setBenefitsText] = useState((initial?.benefits ?? []).join("\n"));
  const [isFeatured, setIsFeatured] = useState(initial?.isFeatured ?? false);
  const [status, setStatus] = useState<"active" | "inactive">(initial?.status ?? "active");

  const payload = () => ({
    category,
    slug: slug.trim() || undefined,
    name: name.trim(),
    shortDescription: shortDescription.trim(),
    description: description.trim(),
    priceInr: Number(priceInr),
    durationMinutes: Number(durationMinutes),
    imageUrl: imageUrl.trim(),
    benefits: benefitsText
      .split("\n")
      .map((b) => b.trim())
      .filter(Boolean),
    isFeatured,
    status,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);

    const url =
      mode === "create"
        ? "/api/admin/services"
        : `/api/admin/services/${initial!.id}`;
    const method = mode === "create" ? "POST" : "PATCH";

    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload()),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        setError(json.error?.message ?? "Could not save service");
        return;
      }
      router.push("/admin/services");
      router.refresh();
    } catch {
      setError("Could not save service");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl">
      {initial && (
        <p className="text-xs text-warm-muted">
          Last updated {formatLeadDate(initial.updatedAt)}
        </p>
      )}

      <div className="grid sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label className="text-xs uppercase tracking-wider text-warm-muted">Category</Label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as ServiceCategory)}
            className={adminInputClassFlat}
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {SERVICE_CATEGORY_LABELS[c]}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-2">
          <Label className="text-xs uppercase tracking-wider text-warm-muted">Slug</Label>
          <input
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            placeholder="auto from name if empty"
            className={adminInputClassFlat}
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label className="text-xs uppercase tracking-wider text-warm-muted">Service name</Label>
        <input
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={adminInputClassFlat}
        />
      </div>

      <div className="space-y-2">
        <Label className="text-xs uppercase tracking-wider text-warm-muted">Short description</Label>
        <input
          required
          value={shortDescription}
          onChange={(e) => setShortDescription(e.target.value)}
          className={adminInputClassFlat}
        />
      </div>

      <div className="space-y-2">
        <Label className="text-xs uppercase tracking-wider text-warm-muted">Full description</Label>
        <textarea
          required
          rows={5}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className={adminInputClassFlat}
        />
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label className="text-xs uppercase tracking-wider text-warm-muted">Price (INR)</Label>
          <input
            required
            type="number"
            min={0}
            value={priceInr}
            onChange={(e) => setPriceInr(e.target.value)}
            className={adminInputClassFlat}
          />
        </div>
        <div className="space-y-2">
          <Label className="text-xs uppercase tracking-wider text-warm-muted">Duration (minutes)</Label>
          <input
            required
            type="number"
            min={15}
            value={durationMinutes}
            onChange={(e) => setDurationMinutes(e.target.value)}
            className={adminInputClassFlat}
          />
        </div>
      </div>

      <ImageUploadField
        label="Featured image"
        value={imageUrl}
        folder="services"
        onChange={(url) => setImageUrl(url)}
      />

      <div className="space-y-2">
        <Label className="text-xs uppercase tracking-wider text-warm-muted">
          Benefits (one per line)
        </Label>
        <textarea
          rows={4}
          value={benefitsText}
          onChange={(e) => setBenefitsText(e.target.value)}
          className={adminInputClassFlat}
        />
      </div>

      <div className="flex flex-wrap gap-6">
        <label className="flex items-center gap-2 text-sm text-warm-700">
          <input
            type="checkbox"
            checked={isFeatured}
            onChange={(e) => setIsFeatured(e.target.checked)}
            className="rounded border-warm-300"
          />
          Featured service
        </label>
        <label className="flex items-center gap-2 text-sm text-warm-700">
          <input
            type="checkbox"
            checked={status === "active"}
            onChange={(e) => setStatus(e.target.checked ? "active" : "inactive")}
            className="rounded border-warm-300"
          />
          Active (visible on website)
        </label>
      </div>

      {error && (
        <p className="text-sm text-error" role="alert">
          {error}
        </p>
      )}

      <div className="flex flex-wrap gap-3 pt-4 border-t border-warm-300/20">
        <Button type="submit" disabled={saving}>
          {saving ? "Saving…" : mode === "create" ? "Create service" : "Save changes"}
        </Button>
        <Button type="button" variant="secondary" asChild>
          <Link href="/admin/services">Cancel</Link>
        </Button>
        {mode === "edit" && initial && (
          <DeleteConfirmDialog
            title="Hide this service?"
            description="The service will be removed from the public website. You can reactivate it later from the edit page."
            triggerLabel="Hide service"
            triggerClassName="text-xs text-error hover:underline ml-auto"
            onConfirm={async () => {
              const res = await fetch(`/api/admin/services/${initial.id}`, { method: "DELETE" });
              const json = await res.json();
              if (!res.ok || !json.success) {
                throw new Error(json.error?.message ?? "Could not hide service");
              }
              router.push("/admin/services");
              router.refresh();
            }}
          />
        )}
      </div>
    </form>
  );
}
