"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ImageUploadField } from "@/components/admin/image-upload-field";
import { DeleteConfirmDialog } from "@/components/admin/delete-confirm-dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { STAFF_ROLE_LABELS } from "@/lib/content/mappers";
import type { StaffAdminRow } from "@/lib/admin/staff-cms";
import type { StaffRole } from "@/lib/supabase/types";
import { formatLeadDate } from "@/components/admin/lead-format";
import { adminInputClass } from "@/components/admin/admin-input-class";

const ROLES = Object.keys(STAFF_ROLE_LABELS) as StaffRole[];

export function StaffForm({
  initial,
  mode,
}: {
  initial?: StaffAdminRow;
  mode: "create" | "edit";
}) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [slug, setSlug] = useState(initial?.slug ?? "");
  const [fullName, setFullName] = useState(initial?.fullName ?? "");
  const [photoUrl, setPhotoUrl] = useState(initial?.photoUrl ?? "");
  const [storagePath, setStoragePath] = useState<string | null>(initial?.storagePath ?? null);
  const [role, setRole] = useState<StaffRole>(initial?.role ?? "hair_stylist");
  const [experienceYears, setExperienceYears] = useState(String(initial?.experienceYears ?? 3));
  const [bio, setBio] = useState(initial?.bio ?? "");
  const [specializationsText, setSpecializationsText] = useState(
    (initial?.specializations ?? []).join("\n")
  );
  const [instagramUrl, setInstagramUrl] = useState(initial?.instagramUrl ?? "");
  const [isFeatured, setIsFeatured] = useState(initial?.isFeatured ?? false);
  const [status, setStatus] = useState<"active" | "inactive">(initial?.status ?? "active");

  const handlePhotoChange = (url: string, path?: string | null) => {
    setPhotoUrl(url);
    if (path !== undefined) setStoragePath(path);
  };

  const payload = () => ({
    slug: slug.trim() || undefined,
    fullName: fullName.trim(),
    photoUrl: photoUrl.trim(),
    storagePath,
    role,
    experienceYears: Number(experienceYears),
    bio: bio.trim(),
    specializations: specializationsText
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean),
    instagramUrl: instagramUrl.trim() || null,
    isFeatured,
    status,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!photoUrl.trim()) {
      setError("Please upload or paste a photo URL");
      return;
    }
    setSaving(true);
    setError(null);

    const url =
      mode === "create" ? "/api/admin/staff" : `/api/admin/staff/${initial!.id}`;
    const method = mode === "create" ? "POST" : "PATCH";

    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload()),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        setError(json.error?.message ?? "Could not save staff member");
        return;
      }
      router.push("/admin/staff");
      router.refresh();
    } catch {
      setError("Could not save staff member");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl">
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="sm:col-span-2">
          <Label htmlFor="fullName">Full name</Label>
          <input
            id="fullName"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className={adminInputClass}
          />
        </div>
        <div>
          <Label htmlFor="slug">Slug (optional)</Label>
          <input
            id="slug"
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            placeholder="auto-generated"
            className={adminInputClass}
          />
        </div>
        <div>
          <Label htmlFor="role">Role</Label>
          <select
            id="role"
            value={role}
            onChange={(e) => setRole(e.target.value as StaffRole)}
            className={adminInputClass}
          >
            {ROLES.map((r) => (
              <option key={r} value={r}>
                {STAFF_ROLE_LABELS[r]}
              </option>
            ))}
          </select>
        </div>
        <div>
          <Label htmlFor="experience">Experience (years)</Label>
          <input
            id="experience"
            type="number"
            min={0}
            max={50}
            required
            value={experienceYears}
            onChange={(e) => setExperienceYears(e.target.value)}
            className={adminInputClass}
          />
        </div>
        <div>
          <Label htmlFor="status">Status</Label>
          <select
            id="status"
            value={status}
            onChange={(e) => setStatus(e.target.value as "active" | "inactive")}
            className={adminInputClass}
          >
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
      </div>

      <ImageUploadField
        label="Photo"
        value={photoUrl}
        onChange={handlePhotoChange}
        folder="staff"
      />

      <div>
        <Label htmlFor="bio">Bio</Label>
        <textarea
          id="bio"
          rows={4}
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          className={adminInputClass}
        />
      </div>

      <div>
        <Label htmlFor="specializations">Specializations (one per line)</Label>
        <textarea
          id="specializations"
          rows={3}
          value={specializationsText}
          onChange={(e) => setSpecializationsText(e.target.value)}
          className={adminInputClass}
        />
      </div>

      <div>
        <Label htmlFor="instagram">Instagram URL (optional)</Label>
        <input
          id="instagram"
          type="url"
          value={instagramUrl}
          onChange={(e) => setInstagramUrl(e.target.value)}
          className={adminInputClass}
        />
      </div>

      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={isFeatured}
          onChange={(e) => setIsFeatured(e.target.checked)}
          className="rounded border-warm-300"
        />
        Featured on homepage
      </label>

      {mode === "edit" && initial && (
        <p className="text-xs text-warm-muted">Last updated {formatLeadDate(initial.updatedAt)}</p>
      )}

      {error && (
        <p className="text-sm text-error" role="alert">
          {error}
        </p>
      )}

      <div className="flex flex-wrap gap-3 pt-4 border-t border-warm-300/20">
        <Button type="submit" disabled={saving}>
          {saving ? "Saving…" : mode === "create" ? "Create staff member" : "Save changes"}
        </Button>
        <Link
          href="/admin/staff"
          className="inline-flex items-center text-sm text-warm-muted hover:text-gold-text"
        >
          Cancel
        </Link>
        {mode === "edit" && initial && initial.status === "active" && (
          <DeleteConfirmDialog
            title="Hide staff member?"
            description={`${initial.fullName} will be hidden from the public site. You can reactivate them from this page.`}
            triggerLabel="Hide staff member"
            triggerClassName="text-xs text-error hover:underline ml-auto"
            onConfirm={async () => {
              const res = await fetch(`/api/admin/staff/${initial.id}`, { method: "DELETE" });
              const json = await res.json();
              if (!res.ok || !json.success) {
                throw new Error(json.error?.message ?? "Could not hide staff member");
              }
              router.push("/admin/staff");
              router.refresh();
            }}
          />
        )}
      </div>
    </form>
  );
}
