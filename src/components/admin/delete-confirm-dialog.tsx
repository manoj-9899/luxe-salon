"use client";

import { useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

export function DeleteConfirmDialog({
  title,
  description,
  onConfirm,
  triggerLabel = "Delete",
  triggerClassName,
}: {
  title: string;
  description: string;
  onConfirm: () => Promise<void>;
  triggerLabel?: string;
  triggerClassName?: string;
}) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleConfirm = async () => {
    setLoading(true);
    setError(null);
    try {
      await onConfirm();
      setOpen(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={
          triggerClassName ??
          "inline-flex items-center min-h-11 px-2 text-xs text-error hover:underline"
        }
      >
        {triggerLabel}
      </button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="bg-white border border-warm-300/30 max-w-md">
          <h2 className="font-display text-lg text-warm-900 pr-8">{title}</h2>
          <p className="text-sm text-warm-muted mt-2">{description}</p>
          {error && (
            <p className="text-sm text-error mt-2" role="alert">
              {error}
            </p>
          )}
          <div className="flex flex-wrap gap-2 mt-6 justify-end">
            <Button type="button" variant="secondary" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button
              type="button"
              className="bg-error text-white hover:bg-error/90"
              disabled={loading}
              onClick={handleConfirm}
            >
              {loading ? "Removing…" : "Confirm"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
