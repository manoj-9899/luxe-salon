"use client";

import { useState } from "react";
import type { PublicService } from "@/lib/content/types";
import { siteConfig } from "@/data/site";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { FieldError, FormError, HoneypotField, honeypotValue } from "@/components/forms/form-feedback";
import {
  getErrorMessage,
  getFieldErrors,
  isServiceUnavailable,
  submitToApi,
} from "@/lib/api/client";
import { CheckCircle } from "lucide-react";

interface ServiceInquiryResponse {
  id: string;
  status: string;
  createdAt: string;
  service: { slug: string; name: string };
}

export function ServiceInquiryForm({ service }: { service: PublicService }) {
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
    preferredDate: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setFieldErrors({});
    setServiceUnavailable(false);

    const result = await submitToApi<ServiceInquiryResponse>(
      "/api/service-inquiries",
      {
        serviceSlug: service.slug,
        name: form.name,
        phone: form.phone,
        email: form.email || undefined,
        preferredDate: form.preferredDate || undefined,
        message: form.message,
        website: honeypotValue(trap),
      }
    );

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
      <div className="text-center py-8">
        <CheckCircle className="h-12 w-12 text-success mx-auto mb-4" />
        <h3 className="font-display text-xl mb-2">Inquiry received</h3>
        <p className="text-warm-700 text-sm mb-4">
          We&apos;ll reach out about <strong>{service.name}</strong> within 2 hours
          during business hours.
        </p>
        <Button asChild variant="whatsapp" size="sm">
          <a
            href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(`Hi Luxe Studio, I submitted an inquiry about ${service.name}.`)}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Chat on WhatsApp
          </a>
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 relative">
      {error && (
        <FormError message={error} showWhatsAppFallback={serviceUnavailable} />
      )}
      <div>
        <Label htmlFor="si-name">Name *</Label>
        <Input
          id="si-name"
          required
          className="mt-2"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          aria-invalid={!!fieldErrors.name}
          aria-describedby={fieldErrors.name ? "si-name-error" : undefined}
        />
        <FieldError id="si-name-error" message={fieldErrors.name} />
      </div>
      <div>
        <Label htmlFor="si-phone">Phone *</Label>
        <Input
          id="si-phone"
          type="tel"
          required
          className="mt-2"
          placeholder="10-digit mobile number"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          aria-invalid={!!fieldErrors.phone}
          aria-describedby={fieldErrors.phone ? "si-phone-error" : undefined}
        />
        <FieldError id="si-phone-error" message={fieldErrors.phone} />
      </div>
      <div>
        <Label htmlFor="si-email">Email</Label>
        <Input
          id="si-email"
          type="email"
          className="mt-2"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <FieldError message={fieldErrors.email} />
      </div>
      <div>
        <Label htmlFor="si-date">Preferred date (optional)</Label>
        <Input
          id="si-date"
          type="date"
          className="mt-2"
          min={new Date().toISOString().split("T")[0]}
          value={form.preferredDate}
          onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
        />
        <FieldError message={fieldErrors.preferredDate} />
      </div>
      <div>
        <Label htmlFor="si-message">Your question *</Label>
        <Textarea
          id="si-message"
          required
          className="mt-2"
          placeholder="Tell us about your needs, skin/hair concerns, or preferred stylist…"
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
        />
        <FieldError message={fieldErrors.message} />
      </div>
      <HoneypotField checked={trap} onChange={setTrap} />
      <Button type="submit" className="w-full" disabled={loading}>
        {loading ? "Sending…" : "Send Inquiry"}
      </Button>
    </form>
  );
}
