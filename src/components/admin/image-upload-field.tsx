"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

export function ImageUploadField({
  label,
  value,
  onChange,
  folder,
}: {
  label: string;
  value: string;
  onChange: (url: string, storagePath?: string | null) => void;
  folder: "services" | "gallery" | "staff";
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFile = async (file: File | undefined) => {
    if (!file) return;
    setUploading(true);
    setError(null);

    const form = new FormData();
    form.append("file", file);
    form.append("folder", folder);

    try {
      const res = await fetch("/api/admin/upload", { method: "POST", body: form });
      const json = await res.json();
      if (!res.ok || !json.success) {
        setError(json.error?.message ?? "Upload failed");
        return;
      }
      onChange(json.data.url, json.data.path);
    } catch {
      setError("Upload failed");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-2">
      <Label className="text-xs uppercase tracking-wider text-warm-muted">{label}</Label>
      {value && (
        <div className="relative w-full max-w-xs aspect-[4/3] rounded-sm overflow-hidden border border-warm-300/30">
          <Image src={value} alt="Preview" fill className="object-cover" sizes="320px" />
        </div>
      )}
      <div className="flex flex-wrap gap-2 items-center">
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="hidden"
          onChange={(e) => handleFile(e.target.files?.[0])}
        />
        <button
          type="button"
          disabled={uploading}
          onClick={() => inputRef.current?.click()}
          className={cn(
            "text-xs font-semibold uppercase tracking-wider px-4 py-2 min-h-11 rounded-sm border border-warm-300/40",
            "hover:border-gold/50 transition-colors disabled:opacity-50"
          )}
        >
          {uploading ? "Uploading…" : value ? "Replace image" : "Upload image"}
        </button>
        <span className="text-xs text-warm-muted">or paste URL below</span>
      </div>
      <input
        type="url"
        value={value}
        onChange={(e) => onChange(e.target.value, null)}
        placeholder="/images/… or https://…"
        className="w-full text-sm rounded-sm border border-warm-300/40 px-3 py-2"
      />
      {error && (
        <p className="text-xs text-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
