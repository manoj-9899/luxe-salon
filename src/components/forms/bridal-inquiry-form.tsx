"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { siteConfig } from "@/data/site";
import { bridalPackages } from "@/data/bridal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { FieldError, FormError, HoneypotField, honeypotValue } from "@/components/forms/form-feedback";
import { getErrorMessage, getFieldErrors, isServiceUnavailable, submitToApi } from "@/lib/api/client";
import { CheckCircle } from "lucide-react";

interface BridalInquiryResponse {
  id: string;
  status: string;
  createdAt: string;
}

export function BridalInquiryForm({
  defaultPackage,
}: {
  defaultPackage?: string;
}) {
  const searchParams = useSearchParams();
  const packageFromUrl = searchParams.get("package") ?? defaultPackage ?? "signature";

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [serviceUnavailable, setServiceUnavailable] = useState(false);
  const [trap, setTrap] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    weddingDate: "",
    packageInterest: packageFromUrl,
    eventType: "wedding",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setFieldErrors({});
    setServiceUnavailable(false);

    const result = await submitToApi<BridalInquiryResponse>("/api/bridal-inquiries", {
      name: form.name,
      phone: form.phone,
      email: form.email || undefined,
      weddingDate: form.weddingDate,
      packageInterest: form.packageInterest,
      eventType: form.eventType,
      message: form.message || undefined,
      website: honeypotValue(trap),
    });

    setLoading(false);

    if (!result.success) {
      setError(getErrorMessage(result));
      setFieldErrors(getFieldErrors(result.error.details));
      setServiceUnavailable(isServiceUnavailable(result));
      return;
    }

    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="text-center py-12">
        <CheckCircle className="h-14 w-14 text-success mx-auto mb-4" />
        <h3 className="font-display text-2xl mb-2">Thank you — we&apos;ll be in touch soon</h3>
        <p className="text-warm-700 mb-6">
          Our bridal coordinator will contact you within 24 hours via WhatsApp or phone.
        </p>
        <Button asChild variant="whatsapp">
          <a href={`https://wa.me/${siteConfig.whatsapp}`} target="_blank" rel="noopener noreferrer">
            Chat on WhatsApp
          </a>
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5 relative">
      {error && (
        <FormError message={error} showWhatsAppFallback={serviceUnavailable} />
      )}
      <div>
        <Label htmlFor="b-name">Name *</Label>
        <Input
          id="b-name"
          required
          className="mt-2"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          aria-invalid={!!fieldErrors.name}
          aria-describedby={fieldErrors.name ? "b-name-error" : undefined}
        />
        <FieldError id="b-name-error" message={fieldErrors.name} />
      </div>
      <div>
        <Label htmlFor="b-phone">Phone *</Label>
        <Input
          id="b-phone"
          type="tel"
          required
          className="mt-2"
          placeholder="10-digit mobile number"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          aria-invalid={!!fieldErrors.phone}
          aria-describedby={fieldErrors.phone ? "b-phone-error" : undefined}
        />
        <FieldError id="b-phone-error" message={fieldErrors.phone} />
      </div>
      <div>
        <Label htmlFor="b-email">Email</Label>
        <Input
          id="b-email"
          type="email"
          className="mt-2"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <FieldError message={fieldErrors.email} />
      </div>
      <div>
        <Label htmlFor="b-date">Wedding Date *</Label>
        <Input
          id="b-date"
          type="date"
          required
          className="mt-2"
          min={new Date().toISOString().split("T")[0]}
          value={form.weddingDate}
          onChange={(e) => setForm({ ...form, weddingDate: e.target.value })}
          aria-invalid={!!fieldErrors.weddingDate}
          aria-describedby={fieldErrors.weddingDate ? "b-date-error" : undefined}
        />
        <FieldError id="b-date-error" message={fieldErrors.weddingDate} />
      </div>
      <div>
        <Label htmlFor="b-package">Package Interest *</Label>
        <Select
          value={form.packageInterest}
          onValueChange={(value) => setForm({ ...form, packageInterest: value })}
        >
          <SelectTrigger id="b-package" className="mt-2">
            <SelectValue placeholder="Select package" />
          </SelectTrigger>
          <SelectContent>
            {bridalPackages.map((p) => (
              <SelectItem key={p.id} value={p.id}>
                {p.name}
              </SelectItem>
            ))}
            <SelectItem value="not-sure">Not Sure</SelectItem>
          </SelectContent>
        </Select>
        <FieldError message={fieldErrors.packageInterest} />
      </div>
      <div>
        <Label htmlFor="b-event">Event Type</Label>
        <Select
          value={form.eventType}
          onValueChange={(value) => setForm({ ...form, eventType: value })}
        >
          <SelectTrigger id="b-event" className="mt-2">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="wedding">Wedding</SelectItem>
            <SelectItem value="engagement">Engagement</SelectItem>
            <SelectItem value="reception">Reception</SelectItem>
            <SelectItem value="other">Other</SelectItem>
          </SelectContent>
        </Select>
        <FieldError message={fieldErrors.eventType} />
      </div>
      <div>
        <Label htmlFor="b-message">Message</Label>
        <Textarea
          id="b-message"
          className="mt-2"
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
        />
        <FieldError message={fieldErrors.message} />
      </div>
      <HoneypotField checked={trap} onChange={setTrap} />
      <Button type="submit" className="w-full" disabled={loading}>
        {loading ? "Submitting…" : "Request Bridal Consultation"}
      </Button>
      <p className="text-xs text-warm-muted text-center">
        Prefer to chat?{" "}
        <a
          href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent("Hi Luxe Studio, I'm interested in your bridal packages.")}`}
          className="text-gold-text hover:underline"
          target="_blank"
          rel="noopener noreferrer"
        >
          WhatsApp Us
        </a>
      </p>
    </form>
  );
}
