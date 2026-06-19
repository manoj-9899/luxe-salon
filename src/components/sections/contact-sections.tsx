import Link from "next/link";
import { copy } from "@/data/copy";
import { getPublicSettings } from "@/lib/content/settings";
import { CollapsibleMap } from "@/components/business/collapsible-map";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

/** Desktop sidebar — essentials only, no competing CTA buttons */
export async function ContactInfoSection() {
  const settings = await getPublicSettings();
  const content = copy.contact.info;

  return (
    <div className="space-y-6 hidden lg:block">
      <div>
        <p className="type-overline text-gold-text mb-2">{content.overline}</p>
        <h2 className="font-display text-2xl md:text-3xl tracking-[-0.02em]">{content.title}</h2>
        <p className="text-warm-700 mt-4 leading-relaxed">{content.intro}</p>
      </div>
      <ul className="space-y-5 text-warm-700">
        <li className="flex gap-3">
          <MapPin className="h-5 w-5 text-gold-text shrink-0 mt-0.5" />
          <span>{settings.address.full}</span>
        </li>
        <li className="flex gap-3">
          <Phone className="h-5 w-5 text-gold-text shrink-0 mt-0.5" />
          <a href={`tel:${settings.phone}`} className="hover:text-gold-text transition-colors">
            {settings.phoneDisplay}
          </a>
        </li>
        <li className="flex gap-3">
          <Mail className="h-5 w-5 text-gold-text shrink-0 mt-0.5" />
          <a
            href={`mailto:${settings.contact.contactEmail}`}
            className="hover:text-gold-text transition-colors"
          >
            {settings.contact.contactEmail}
          </a>
        </li>
        <li className="flex gap-3">
          <Clock className="h-5 w-5 text-gold-text shrink-0 mt-0.5" />
          <div>
            {settings.hoursDisplay.map((h) => (
              <p key={h.days}>
                <span className="font-medium text-warm-900">{h.days}:</span> {h.time}
              </p>
            ))}
          </div>
        </li>
      </ul>
      <p className="text-sm text-warm-muted pt-2 border-t border-warm-300/30">
        {copy.contact.secondary.whatsapp}{" "}
        <a
          href={
            settings.social.whatsapp ??
            `https://wa.me/${settings.contact.whatsappNumber}`
          }
          target="_blank"
          rel="noopener noreferrer"
          className="text-gold-text hover:underline"
        >
          WhatsApp
        </a>
        {" · "}
        <Link href="/book-appointment" className="text-gold-text hover:underline">
          {copy.contact.secondary.book}
        </Link>
      </p>
    </div>
  );
}

export async function MapSection() {
  const settings = await getPublicSettings();
  const query = encodeURIComponent(settings.address.full);
  const directionsUrl =
    settings.googleMapsUrl ??
    `https://www.google.com/maps/search/?api=1&query=${query}`;

  const mapEmbed = (
    <div className="rounded-sm overflow-hidden h-[280px] md:h-[420px] bg-warm-100 border border-warm-300/30">
      <iframe
        title="Luxe Studio salon location, Jubilee Hills, Hyderabad"
        src={`https://maps.google.com/maps?q=${query}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
        className="w-full h-full border-0"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );

  return (
    <section className="border-t border-warm-300/30 bg-ivory py-8 md:py-14" id="map">
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6 md:px-12 lg:px-16">
        <CollapsibleMap
          address={settings.address.full}
          directionsUrl={directionsUrl}
        >
          {mapEmbed}
        </CollapsibleMap>
      </div>
    </section>
  );
}
