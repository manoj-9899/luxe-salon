"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import type { PublicCategory, PublicService } from "@/lib/content/types";
import { siteConfig } from "@/data/site";
import { ServiceCard } from "@/components/business/service-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BookingStepIndicator } from "@/components/forms/booking-step-indicator";
import { FieldError, FormError, HoneypotField, honeypotValue } from "@/components/forms/form-feedback";
import { PageContainer, Section } from "@/components/layout/section";
import { DurationTag, Price } from "@/components/ui/price";
import { TIME_SLOTS } from "@/lib/validations/appointments";
import {
  getErrorMessage,
  getFieldErrors,
  isServiceUnavailable,
  submitToApi,
} from "@/lib/api/client";
import { CheckCircle } from "lucide-react";

interface AppointmentResponse {
  id: string;
  status: string;
  createdAt: string;
}

export function AppointmentBookingWizard({
  services,
  categories,
}: {
  services: PublicService[];
  categories: PublicCategory[];
}) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const preselected = searchParams.get("service");
  const stepParam = searchParams.get("step");

  const [step, setStep] = useState<1 | 2 | 3>(
    stepParam === "datetime" ? 2 : 1
  );
  const [selected, setSelected] = useState<PublicService | null>(
    () => services.find((s) => s.slug === preselected) ?? null
  );
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [form, setForm] = useState({ name: "", phone: "", email: "", notes: "" });
  const [trap, setTrap] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [serviceUnavailable, setServiceUnavailable] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected) return;

    setSubmitting(true);
    setError(null);
    setFieldErrors({});
    setServiceUnavailable(false);

    const result = await submitToApi<AppointmentResponse>("/api/appointments", {
      serviceSlug: selected.slug,
      preferredDate: date,
      preferredTime: time,
      customerName: form.name,
      customerPhone: form.phone,
      customerEmail: form.email || undefined,
      notes: form.notes || undefined,
      website: honeypotValue(trap),
    });

    setSubmitting(false);

    if (!result.success) {
      setError(getErrorMessage(result));
      setFieldErrors(getFieldErrors(result.error.details));
      setServiceUnavailable(isServiceUnavailable(result));
      return;
    }

    router.push(
      `/book-appointment/confirmation?id=${encodeURIComponent(result.data.id)}`
    );
  };

  return (
    <Section theme="light" className="pt-28">
      <PageContainer narrow>
        <BookingStepIndicator current={step} />
        <div className="mt-10">
          {step === 1 && (
            <div>
              <h1 className="font-display text-3xl mb-2">Choose your service</h1>
              <p className="text-warm-700 mb-8">Select a treatment to book your appointment.</p>
              {selected && (
                <div className="mb-6 p-4 rounded-lg bg-gold/10 border border-gold/30 flex items-center justify-between">
                  <div>
                    <p className="font-medium">{selected.name}</p>
                    <div className="flex gap-4 mt-1">
                      <DurationTag duration={selected.durationLabel} />
                      <Price amount={selected.price} />
                    </div>
                  </div>
                  <button
                    type="button"
                    className="text-sm text-gold-text"
                    onClick={() => setSelected(null)}
                  >
                    Change
                  </button>
                </div>
              )}
              <Tabs defaultValue={selected?.category ?? "hair"}>
                <TabsList className="mb-6 flex-wrap">
                  {categories.map((c) => (
                    <TabsTrigger key={c.slug} value={c.slug}>
                      {c.name}
                    </TabsTrigger>
                  ))}
                </TabsList>
                {categories.map((c) => (
                  <TabsContent key={c.slug} value={c.slug}>
                    <div className="grid gap-4">
                      {services
                        .filter((s) => s.category === c.slug)
                        .map((s) => (
                          <ServiceCard
                            key={s.slug}
                            service={s}
                            selected={selected?.slug === s.slug}
                            onSelect={() => setSelected(s)}
                            compact
                          />
                        ))}
                    </div>
                  </TabsContent>
                ))}
              </Tabs>
              {selected?.slug === "bridal-makeup" && (
                <div className="mt-6 p-4 rounded-lg bg-black text-ivory text-sm">
                  For full bridal packages, visit our{" "}
                  <Link href="/bridal" className="text-gold-text underline">
                    Bridal Studio
                  </Link>
                  .
                </div>
              )}
              <div className="mt-8 flex flex-col-reverse sm:flex-row sm:justify-between sm:items-center gap-4">
                <Link href="/services" className="text-sm text-warm-muted hover:text-gold-text text-center sm:text-left">
                  Not sure? Browse services
                </Link>
                <Button disabled={!selected} onClick={() => setStep(2)} className="w-full sm:w-auto">
                  Continue
                </Button>
              </div>
            </div>
          )}

          {step === 2 && selected && (
            <div>
              <h1 className="font-display text-3xl mb-2">Pick date & time</h1>
              <p className="text-warm-700 mb-8">
                Booking: <strong>{selected.name}</strong>
              </p>
              <div className="space-y-6">
                <div>
                  <Label htmlFor="date">Preferred date</Label>
                  <Input
                    id="date"
                    type="date"
                    className="mt-2"
                    min={new Date().toISOString().split("T")[0]}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                  />
                </div>
                {date && (
                  <div>
                    <Label>Available time slots</Label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 mt-2">
                      {TIME_SLOTS.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setTime(slot)}
                          aria-pressed={time === slot}
                          className={`h-11 rounded-md text-sm border transition-colors ${
                            time === slot
                              ? "border-gold bg-gold/10 text-gold-text"
                              : "border-warm-300/40 hover:border-gold/60"
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              <div className="mt-8 flex justify-between">
                <Button variant="ghost" onClick={() => setStep(1)}>
                  ← Back
                </Button>
                <Button disabled={!date || !time} onClick={() => setStep(3)}>
                  Continue
                </Button>
              </div>
            </div>
          )}

          {step === 3 && selected && (
            <form onSubmit={handleSubmit} className="relative pb-4">
              <h1 className="font-display text-3xl mb-2">Your details</h1>
              <div className="rounded-xl border border-warm-300/40 p-6 mb-8 bg-white">
                <p className="font-medium">{selected.name}</p>
                <p className="text-sm text-warm-muted mt-1">
                  {date} at {time} · {selected.durationLabel}
                </p>
                <Price amount={selected.price} className="mt-2 block" />
              </div>
              {error && (
                <FormError
                  message={error}
                  className="mb-6"
                  showWhatsAppFallback={serviceUnavailable}
                />
              )}
              <div className="space-y-5">
                <div>
                  <Label htmlFor="name">Name *</Label>
                  <Input
                    id="name"
                    required
                    autoComplete="name"
                    className="mt-2"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    aria-invalid={!!(fieldErrors.customerName ?? fieldErrors.name)}
                    aria-describedby={
                      fieldErrors.customerName ?? fieldErrors.name
                        ? "name-error"
                        : undefined
                    }
                  />
                  <FieldError
                    id="name-error"
                    message={fieldErrors.customerName ?? fieldErrors.name}
                  />
                </div>
                <div>
                  <Label htmlFor="phone">Phone *</Label>
                  <Input
                    id="phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    className="mt-2"
                    placeholder="10-digit mobile number"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    aria-invalid={!!(fieldErrors.customerPhone ?? fieldErrors.phone)}
                    aria-describedby={
                      fieldErrors.customerPhone ?? fieldErrors.phone
                        ? "phone-error"
                        : undefined
                    }
                  />
                  <FieldError
                    id="phone-error"
                    message={fieldErrors.customerPhone ?? fieldErrors.phone}
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    autoComplete="email"
                    className="mt-2"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="notes">Notes</Label>
                  <Textarea
                    id="notes"
                    className="mt-2"
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  />
                </div>
              </div>
              <p className="text-xs text-warm-muted mt-4">
                We&apos;ll confirm your appointment via phone or WhatsApp within 2 hours during business hours.
              </p>
              <HoneypotField checked={trap} onChange={setTrap} />
              <div className="mt-8 flex justify-between">
                <Button type="button" variant="ghost" onClick={() => setStep(2)}>
                  ← Back
                </Button>
                <Button type="submit" disabled={submitting}>
                  {submitting ? "Submitting…" : "Submit Request"}
                </Button>
              </div>
            </form>
          )}
        </div>
      </PageContainer>
    </Section>
  );
}

export function BookingConfirmation({ referenceId }: { referenceId?: string }) {
  return (
    <Section theme="light" className="pt-28 min-h-[60vh]">
      <PageContainer narrow className="text-center">
        <CheckCircle className="h-16 w-16 text-success mx-auto mb-6" />
        <h1 className="font-display text-3xl md:text-4xl mb-4">
          Your appointment request is received
        </h1>
        {referenceId && (
          <p className="text-sm text-warm-muted mb-4">
            Reference:{" "}
            <span className="font-mono text-warm-700">
              {referenceId.slice(0, 8).toUpperCase()}
            </span>
          </p>
        )}
        <p className="text-warm-700 mb-8 max-w-md mx-auto">
          Our team will confirm within 2 hours during business hours ({siteConfig.hours[0].time}).
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild>
            <a href={`https://wa.me/${siteConfig.whatsapp}`} target="_blank" rel="noopener noreferrer">
              Chat on WhatsApp
            </a>
          </Button>
          <Button asChild variant="secondary">
            <Link href="/services">Explore More Services</Link>
          </Button>
        </div>
      </PageContainer>
    </Section>
  );
}
