import { Suspense } from "react";
import { AppointmentBookingWizard } from "@/components/forms/booking-wizard";
import { getActiveCategories, getActiveServices } from "@/lib/content/services";
import { buildPageMetadata, localArea, localKeywords } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: `Book Salon Appointment in ${localArea.city}`,
  description: `Book hair, skin, makeup, or spa services online at Luxe Studio, ${localArea.neighborhood}. Fast confirmation via phone or WhatsApp.`,
  path: "/book-appointment",
  keywords: [...localKeywords.booking],
  og: {
    title: "Book Appointment",
    subtitle: `${localArea.neighborhood}, ${localArea.city}`,
    tag: "Booking",
  },
});

export default async function BookAppointmentPage() {
  const [services, categories] = await Promise.all([
    getActiveServices(),
    getActiveCategories(),
  ]);

  const bookableCategories = categories.filter((c) => c.serviceCount > 0);

  return (
    <Suspense fallback={<div className="pt-32 text-center text-warm-muted">Loading…</div>}>
      <AppointmentBookingWizard services={services} categories={bookableCategories} />
    </Suspense>
  );
}
