"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { SubmissionStatus } from "@/lib/supabase/types";
import type { LeadType } from "@/lib/admin/leads";
import {
  formatInr,
  formatLeadDate,
  phoneLink,
  whatsappLink,
} from "@/components/admin/lead-format";
import {
  STATUS_LABELS,
  STATUS_ORDER as STATUS_OPTIONS,
  STATUS_STYLES,
} from "@/lib/admin/status";
import { cn } from "@/lib/utils";

export { formatInr, formatLeadDate, phoneLink, whatsappLink };

export function StatusSelect({
  type,
  id,
  value,
}: {
  type: LeadType;
  id: string;
  value: SubmissionStatus;
}) {
  const router = useRouter();
  const [pending, setPending] = useState<SubmissionStatus | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const status = pending ?? value;

  const handleChange = async (next: SubmissionStatus) => {
    setPending(next);
    setSaving(true);
    setError(null);

    try {
      const res = await fetch("/api/admin/leads/status", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type, id, status: next }),
      });

      const json = await res.json();

      if (!res.ok || !json.success) {
        setPending(null);
        setError(json.error?.message ?? "Could not save status");
        return;
      }

      setPending(null);
      router.refresh();
    } catch {
      setPending(null);
      setError("Could not save status");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-w-[132px]">
      <select
        value={status}
        disabled={saving}
        onChange={(e) => handleChange(e.target.value as SubmissionStatus)}
        className={cn(
          "w-full text-xs rounded-sm border px-2 py-2 min-h-11 font-medium transition-colors",
          "disabled:opacity-60 disabled:cursor-wait",
          STATUS_STYLES[status]
        )}
        aria-label="Update client status"
        aria-busy={saving}
      >
        {STATUS_OPTIONS.map((s) => (
          <option key={s} value={s}>
            {STATUS_LABELS[s]}
          </option>
        ))}
      </select>
      {saving && (
        <p className="text-[10px] text-warm-muted mt-1" aria-live="polite">
          Saving…
        </p>
      )}
      {error && (
        <p className="text-[10px] text-error mt-1" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
