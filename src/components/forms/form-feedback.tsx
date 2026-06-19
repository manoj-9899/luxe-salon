import { cn } from "@/lib/utils";
import Link from "next/link";
import { siteConfig } from "@/data/site";
import { Button } from "@/components/ui/button";

export function FormError({
  message,
  className,
  showWhatsAppFallback,
}: {
  message?: string | null;
  className?: string;
  showWhatsAppFallback?: boolean;
}) {
  if (!message) return null;

  return (
    <div
      role="alert"
      className={cn(
        "rounded-sm border border-error/30 bg-error/5 px-4 py-3 text-sm text-error space-y-3",
        className
      )}
    >
      <p>{message}</p>
      {showWhatsAppFallback && (
        <Button asChild variant="whatsapp" size="sm" className="w-full sm:w-auto">
          <Link
            href={`https://wa.me/${siteConfig.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Book via WhatsApp instead
          </Link>
        </Button>
      )}
    </div>
  );
}

export function FieldError({
  id,
  message,
}: {
  id?: string;
  message?: string;
}) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 text-xs text-error" role="alert">
      {message}
    </p>
  );
}

export function fieldDescribedBy(error?: string, hintId?: string): string | undefined {
  const ids = [hintId, error ? `${hintId}-error` : undefined].filter(Boolean);
  return ids.length ? ids.join(" ") : undefined;
}

/** API honeypot payload — empty when human, non-empty when bot checked the trap */
export function honeypotValue(trapChecked: boolean): string {
  return trapChecked ? "1" : "";
}

/**
 * Checkbox honeypot — hidden from users. Text honeypots are filled by browser autofill
 * (especially as the first field in a form); checkboxes are not.
 */
export function HoneypotField({
  checked,
  onChange,
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <div
      className="absolute -left-[9999px] h-px w-px overflow-hidden opacity-0"
      aria-hidden="true"
    >
      <label htmlFor="_hp_field">Company fax</label>
      <input
        id="_hp_field"
        type="checkbox"
        tabIndex={-1}
        autoComplete="off"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        data-lpignore="true"
        data-1p-ignore="true"
      />
    </div>
  );
}
