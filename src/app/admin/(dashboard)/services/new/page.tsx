import type { Metadata } from "next";
import Link from "next/link";
import { AdminCard } from "@/components/admin/admin-card";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { AdminSetupRequired } from "@/components/admin/admin-setup-required";
import { ServiceForm } from "@/components/admin/service-form";
import { isAdminConfigured } from "@/lib/admin/auth";

export const metadata: Metadata = {
  title: "New service",
  robots: { index: false, follow: false },
};

export default function AdminNewServicePage() {
  if (!isAdminConfigured()) return <AdminSetupRequired />;

  return (
    <>
      <Link
        href="/admin/services"
        className="inline-flex text-sm text-warm-muted hover:text-gold-text mb-6"
      >
        ← All services
      </Link>
      <AdminPageHeader title="New service" description="Create a service for your public website." />
      <AdminCard className="p-6 md:p-8">
        <ServiceForm mode="create" />
      </AdminCard>
    </>
  );
}
