"use client";

import { useState } from "react";
import { categories } from "@/data/services";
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

interface ContactResponse {
  id: string;
  status: string;
  createdAt: string;
}

export function ContactForm({ successMessage }: { successMessage?: string }) {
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
    serviceInterest: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setFieldErrors({});
    setServiceUnavailable(false);

    const result = await submitToApi<ContactResponse>("/api/contact", {
      name: form.name,
      phone: form.phone,
      email: form.email || undefined,
      serviceInterest: form.serviceInterest,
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
      <div className="text-center py-8">
        <CheckCircle className="h-12 w-12 text-success mx-auto mb-4" />
        <h3 className="font-display text-xl mb-2">Message received</h3>
        <p className="text-warm-700 text-sm leading-relaxed max-w-sm mx-auto">
          {successMessage ?? "Thank you — a member of our team will contact you within one business day."}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5 relative">
      {error && (
        <FormError message={error} showWhatsAppFallback={serviceUnavailable} />
      )}
      <div>
        <Label htmlFor="c-name">Name *</Label>
        <Input
          id="c-name"
          required
          className="mt-2"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          aria-invalid={!!fieldErrors.name}
          aria-describedby={fieldErrors.name ? "c-name-error" : undefined}
        />
        <FieldError id="c-name-error" message={fieldErrors.name} />
      </div>
      <div>
        <Label htmlFor="c-phone">Phone *</Label>
        <Input
          id="c-phone"
          type="tel"
          required
          className="mt-2"
          placeholder="10-digit mobile number"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          aria-invalid={!!(fieldErrors.phone ?? fieldErrors.customerPhone)}
          aria-describedby={fieldErrors.phone ? "c-phone-error" : undefined}
        />
        <FieldError id="c-phone-error" message={fieldErrors.phone ?? fieldErrors.customerPhone} />
      </div>
      <div>
        <Label htmlFor="c-email">Email</Label>
        <Input
          id="c-email"
          type="email"
          className="mt-2"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <FieldError message={fieldErrors.email} />
      </div>
      <div>
        <Label htmlFor="c-service">Service Interest *</Label>
        <Select
          required
          value={form.serviceInterest}
          onValueChange={(value) => setForm({ ...form, serviceInterest: value })}
        >
          <SelectTrigger
            id="c-service"
            className="mt-2"
            aria-invalid={!!fieldErrors.serviceInterest}
            aria-describedby={fieldErrors.serviceInterest ? "c-service-error" : undefined}
          >
            <SelectValue placeholder="Select a service" />
          </SelectTrigger>
          <SelectContent>
            {categories.map((c) => (
              <SelectItem key={c.slug} value={c.slug}>
                {c.name}
              </SelectItem>
            ))}
            <SelectItem value="bridal">Bridal Package</SelectItem>
            <SelectItem value="other">Other</SelectItem>
          </SelectContent>
        </Select>
        <FieldError id="c-service-error" message={fieldErrors.serviceInterest} />
      </div>
      <div>
        <Label htmlFor="c-message">Message</Label>
        <Textarea
          id="c-message"
          className="mt-2"
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
        />
        <FieldError message={fieldErrors.message} />
      </div>
      <HoneypotField checked={trap} onChange={setTrap} />
      <Button type="submit" className="w-full" disabled={loading || !form.serviceInterest}>
        {loading ? "Sending…" : "Send Message"}
      </Button>
    </form>
  );
}
