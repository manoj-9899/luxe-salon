import { phoneLink, whatsappLink } from "@/components/admin/lead-format";

const actionClass =
  "inline-flex items-center justify-center min-h-11 px-4 text-xs font-semibold uppercase tracking-wider rounded-sm border border-gold/40 text-gold-text hover:bg-gold/10 transition-colors";

export function ContactActions({
  name,
  phone,
  whatsappText,
}: {
  name: string;
  phone: string;
  whatsappText?: string;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      <a href={phoneLink(phone)} className={actionClass}>
        Call
      </a>
      <a
        href={whatsappLink(phone, whatsappText ?? `Hi ${name}, this is Luxe Studio.`)}
        target="_blank"
        rel="noopener noreferrer"
        className={actionClass}
      >
        WhatsApp
      </a>
    </div>
  );
}
