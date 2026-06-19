"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import type { BusinessSettingsAdmin } from "@/lib/admin/settings-cms";
import type { DayHours, DayKey } from "@/lib/content/types-staff";
import { formatLeadDate } from "@/components/admin/lead-format";
import { adminInputClass } from "@/components/admin/admin-input-class";

const TABS = ["Business", "Hours", "Social", "Homepage", "Contact"] as const;
type Tab = (typeof TABS)[number];

const DAY_KEYS: DayKey[] = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday",
];

const DAY_LABELS: Record<DayKey, string> = {
  monday: "Monday",
  tuesday: "Tuesday",
  wednesday: "Wednesday",
  thursday: "Thursday",
  friday: "Friday",
  saturday: "Saturday",
  sunday: "Sunday",
};

export function SettingsForm({ initial }: { initial: BusinessSettingsAdmin }) {
  const [tab, setTab] = useState<Tab>("Business");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const [form, setForm] = useState({
    salonName: initial.salonName,
    tagline: initial.tagline,
    phone: initial.phone,
    email: initial.email,
    addressStreet: initial.addressStreet,
    addressCity: initial.addressCity,
    addressState: initial.addressState,
    addressPin: initial.addressPin,
    addressCountry: initial.addressCountry,
    googleMapsUrl: initial.googleMapsUrl ?? "",
    hours: { ...initial.hours },
    socialInstagram: initial.socialInstagram ?? "",
    socialFacebook: initial.socialFacebook ?? "",
    socialWhatsapp: initial.socialWhatsapp ?? "",
    socialYoutube: initial.socialYoutube ?? "",
    heroTitle: initial.heroTitle,
    heroSubtitle: initial.heroSubtitle,
    heroCtaText: initial.heroCtaText,
    contactEmail: initial.contactEmail,
    bookingEmail: initial.bookingEmail,
    whatsappNumber: initial.whatsappNumber,
  });

  const updateHour = (day: DayKey, patch: Partial<DayHours>) => {
    setForm((f) => ({
      ...f,
      hours: { ...f.hours, [day]: { ...f.hours[day], ...patch } },
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    setSuccess(false);

    try {
      const res = await fetch("/api/admin/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          googleMapsUrl: form.googleMapsUrl.trim() || null,
          socialInstagram: form.socialInstagram.trim() || null,
          socialFacebook: form.socialFacebook.trim() || null,
          socialWhatsapp: form.socialWhatsapp.trim() || null,
          socialYoutube: form.socialYoutube.trim() || null,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        setError(json.error?.message ?? "Could not save settings");
        return;
      }
      setSuccess(true);
    } catch {
      setError("Could not save settings");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-3xl">
      <div className="flex flex-wrap gap-2 mb-6 border-b border-warm-300/30 pb-4">
        {TABS.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={`text-xs uppercase tracking-wider px-3 py-2 rounded-sm ${
              tab === t ? "bg-gold text-black font-semibold" : "hover:bg-warm-100 text-warm-muted"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === "Business" && (
        <div className="space-y-4">
          <div>
            <Label htmlFor="salonName">Salon name</Label>
            <input
              id="salonName"
              required
              value={form.salonName}
              onChange={(e) => setForm({ ...form, salonName: e.target.value })}
              className={adminInputClass}
            />
          </div>
          <div>
            <Label htmlFor="tagline">Tagline</Label>
            <input
              id="tagline"
              required
              value={form.tagline}
              onChange={(e) => setForm({ ...form, tagline: e.target.value })}
              className={adminInputClass}
            />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="phone">Phone</Label>
              <input
                id="phone"
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className={adminInputClass}
              />
            </div>
            <div>
              <Label htmlFor="email">Email</Label>
              <input
                id="email"
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className={adminInputClass}
              />
            </div>
          </div>
          <div>
            <Label htmlFor="addressStreet">Street address</Label>
            <input
              id="addressStreet"
              required
              value={form.addressStreet}
              onChange={(e) => setForm({ ...form, addressStreet: e.target.value })}
              className={adminInputClass}
            />
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            <div>
              <Label htmlFor="addressCity">City</Label>
              <input
                id="addressCity"
                required
                value={form.addressCity}
                onChange={(e) => setForm({ ...form, addressCity: e.target.value })}
                className={adminInputClass}
              />
            </div>
            <div>
              <Label htmlFor="addressState">State</Label>
              <input
                id="addressState"
                required
                value={form.addressState}
                onChange={(e) => setForm({ ...form, addressState: e.target.value })}
                className={adminInputClass}
              />
            </div>
            <div>
              <Label htmlFor="addressPin">PIN</Label>
              <input
                id="addressPin"
                required
                value={form.addressPin}
                onChange={(e) => setForm({ ...form, addressPin: e.target.value })}
                className={adminInputClass}
              />
            </div>
          </div>
          <div>
            <Label htmlFor="googleMapsUrl">Google Maps URL (optional)</Label>
            <input
              id="googleMapsUrl"
              type="url"
              value={form.googleMapsUrl}
              onChange={(e) => setForm({ ...form, googleMapsUrl: e.target.value })}
              className={adminInputClass}
            />
          </div>
        </div>
      )}

      {tab === "Hours" && (
        <div className="space-y-4">
          {DAY_KEYS.map((day) => (
            <div
              key={day}
              className="border-b border-warm-300/15 pb-4 space-y-3 sm:space-y-0 sm:grid sm:grid-cols-[100px_1fr_1fr_auto] sm:gap-3 sm:items-end"
            >
              <span className="text-sm font-medium block">{DAY_LABELS[day]}</span>
              <div className="grid grid-cols-2 gap-3 sm:contents">
                <div>
                  <Label className="text-[10px]">Open</Label>
                  <input
                    value={form.hours[day].open}
                    disabled={form.hours[day].closed}
                    onChange={(e) => updateHour(day, { open: e.target.value })}
                    className={adminInputClass}
                  />
                </div>
                <div>
                  <Label className="text-[10px]">Close</Label>
                  <input
                    value={form.hours[day].close}
                    disabled={form.hours[day].closed}
                    onChange={(e) => updateHour(day, { close: e.target.value })}
                    className={adminInputClass}
                  />
                </div>
              </div>
              <label className="flex items-center gap-2 text-sm min-h-11 sm:pb-2">
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded border-warm-300"
                  checked={form.hours[day].closed}
                  onChange={(e) => updateHour(day, { closed: e.target.checked })}
                />
                Closed
              </label>
            </div>
          ))}
        </div>
      )}

      {tab === "Social" && (
        <div className="space-y-4">
          {(
            [
              ["socialInstagram", "Instagram"],
              ["socialFacebook", "Facebook"],
              ["socialWhatsapp", "WhatsApp link"],
              ["socialYoutube", "YouTube"],
            ] as const
          ).map(([key, label]) => (
            <div key={key}>
              <Label htmlFor={key}>{label}</Label>
              <input
                id={key}
                type="url"
                value={form[key]}
                onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                className={adminInputClass}
              />
            </div>
          ))}
        </div>
      )}

      {tab === "Homepage" && (
        <div className="space-y-4">
          <div>
            <Label htmlFor="heroTitle">Hero title</Label>
            <input
              id="heroTitle"
              required
              value={form.heroTitle}
              onChange={(e) => setForm({ ...form, heroTitle: e.target.value })}
              className={adminInputClass}
            />
          </div>
          <div>
            <Label htmlFor="heroSubtitle">Hero subtitle</Label>
            <textarea
              id="heroSubtitle"
              required
              rows={3}
              value={form.heroSubtitle}
              onChange={(e) => setForm({ ...form, heroSubtitle: e.target.value })}
              className={adminInputClass}
            />
          </div>
          <div>
            <Label htmlFor="heroCtaText">Primary CTA text</Label>
            <input
              id="heroCtaText"
              required
              value={form.heroCtaText}
              onChange={(e) => setForm({ ...form, heroCtaText: e.target.value })}
              className={adminInputClass}
            />
          </div>
        </div>
      )}

      {tab === "Contact" && (
        <div className="space-y-4">
          <div>
            <Label htmlFor="contactEmail">Contact form email</Label>
            <input
              id="contactEmail"
              type="email"
              required
              value={form.contactEmail}
              onChange={(e) => setForm({ ...form, contactEmail: e.target.value })}
              className={adminInputClass}
            />
          </div>
          <div>
            <Label htmlFor="bookingEmail">Booking notifications email</Label>
            <input
              id="bookingEmail"
              type="email"
              required
              value={form.bookingEmail}
              onChange={(e) => setForm({ ...form, bookingEmail: e.target.value })}
              className={adminInputClass}
            />
          </div>
          <div>
            <Label htmlFor="whatsappNumber">WhatsApp number (digits, no +)</Label>
            <input
              id="whatsappNumber"
              required
              value={form.whatsappNumber}
              onChange={(e) => setForm({ ...form, whatsappNumber: e.target.value })}
              className={adminInputClass}
            />
          </div>
        </div>
      )}

      <p className="text-xs text-warm-muted mt-6">
        Footer, header, and WhatsApp FAB still use static site config (known limitation).
        Last saved {formatLeadDate(initial.updatedAt)}.
      </p>

      {error && (
        <p className="text-sm text-error mt-4" role="alert">
          {error}
        </p>
      )}
      {success && (
        <p className="text-sm text-success mt-4" role="status">
          Settings saved. Contact page and homepage hero will update within a minute.
        </p>
      )}

      <Button type="submit" disabled={saving} className="mt-6">
        {saving ? "Saving…" : "Save settings"}
      </Button>
    </form>
  );
}
