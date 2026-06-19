import type { Metadata } from "next";
import { AdminCard } from "@/components/admin/admin-card";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { AdminSetupRequired } from "@/components/admin/admin-setup-required";
import { SettingsForm } from "@/components/admin/settings-form";
import { isAdminConfigured } from "@/lib/admin/auth";
import { getBusinessSettingsAdmin, type BusinessSettingsAdmin } from "@/lib/admin/settings-cms";

export const metadata: Metadata = {
  title: "Settings",
  robots: { index: false, follow: false },
};

function SettingsSetupPrompt() {
  return (
    <div className="max-w-lg">
      <h1 className="font-display text-2xl text-warm-900 mb-3">Database setup required</h1>
      <p className="text-sm text-warm-muted leading-relaxed">
        Run migration{" "}
        <code className="text-xs bg-warm-100 px-1 py-0.5 rounded">004_staff_and_settings.sql</code>{" "}
        in Supabase, then <code className="text-xs bg-warm-100 px-1 py-0.5 rounded">npm run db:seed</code>.
      </p>
    </div>
  );
}

export default async function AdminSettingsPage() {
  if (!isAdminConfigured()) return <AdminSetupRequired />;

  let settings: BusinessSettingsAdmin | null = null;
  try {
    settings = await getBusinessSettingsAdmin();
  } catch {
    return <SettingsSetupPrompt />;
  }

  return (
    <>
      <AdminPageHeader
        title="Business settings"
        description="Salon info, hours, social links, homepage hero, and contact details."
      />
      <AdminCard className="p-6 md:p-8">
        <SettingsForm initial={settings} />
      </AdminCard>
    </>
  );
}
