import { BookingConfirmation } from "@/components/forms/booking-wizard";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Booking Confirmation",
  description: "Your appointment request has been received.",
  path: "/book-appointment/confirmation",
  noIndex: true,
});

export default async function BookingConfirmationPage({
  searchParams,
}: {
  searchParams: Promise<{ id?: string }>;
}) {
  const { id } = await searchParams;
  return <BookingConfirmation referenceId={id} />;
}
