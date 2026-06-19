"use client";

import { Phone, Clock, MapPin } from "lucide-react";
import { copy } from "@/data/copy";

export function ContactEssentialsBar({
  phone,
  phoneDisplay,
  address,
  hoursDisplay,
}: {
  phone: string;
  phoneDisplay: string;
  address: string;
  hoursDisplay: { days: string; time: string }[];
  whatsappHref?: string;
}) {
  const hoursSummary = hoursDisplay[0]
    ? `${hoursDisplay[0].days}: ${hoursDisplay[0].time}`
    : "";

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8 lg:mb-0">
      <a
        href={`tel:${phone}`}
        className="luxury-card rounded-sm p-4 flex items-center gap-3 hover:border-gold/30 transition-colors"
      >
        <Phone className="h-5 w-5 text-gold-text shrink-0" strokeWidth={1.5} />
        <div className="min-w-0">
          <p className="text-[10px] uppercase tracking-[0.18em] text-warm-muted">Call us</p>
          <p className="text-sm font-medium text-warm-900 truncate">{phoneDisplay}</p>
        </div>
      </a>

      <div className="luxury-card rounded-sm p-4 flex items-center gap-3">
        <Clock className="h-5 w-5 text-gold-text shrink-0" strokeWidth={1.5} />
        <div className="min-w-0">
          <p className="text-[10px] uppercase tracking-[0.18em] text-warm-muted">Hours</p>
          <p className="text-sm text-warm-700 leading-snug">{hoursSummary}</p>
        </div>
      </div>

      <div className="luxury-card rounded-sm p-4 flex items-center gap-3">
        <MapPin className="h-5 w-5 text-gold-text shrink-0" strokeWidth={1.5} />
        <div className="min-w-0">
          <p className="text-[10px] uppercase tracking-[0.18em] text-warm-muted">Studio</p>
          <p className="text-sm text-warm-700 leading-snug line-clamp-2">{address}</p>
        </div>
      </div>
    </div>
  );
}

export function ContactFormFooter({ whatsappHref }: { whatsappHref: string }) {
  return (
    <p className="text-center text-sm text-warm-muted mt-6 pt-6 border-t border-warm-300/30">
      {copy.contact.secondary.whatsapp}{" "}
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="text-gold-text hover:underline"
      >
        Message on WhatsApp
      </a>
    </p>
  );
}
