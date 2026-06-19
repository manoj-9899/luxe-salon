import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdminCard } from "@/components/admin/admin-card";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { AdminSetupRequired } from "@/components/admin/admin-setup-required";
import { ServiceForm } from "@/components/admin/service-form";
import { isAdminConfigured } from "@/lib/admin/auth";
import { getServiceById } from "@/lib/admin/services-cms";

export const metadata: Metadata = {
  title: "Edit service",
  robots: { index: false, follow: false },
};

export default async function AdminEditServicePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  if (!isAdminConfigured()) return <AdminSetupRequired />;

  const { id } = await params;
  const service = await getServiceById(id);
  if (!service) notFound();

  return (
    <>
      <Link
        href="/admin/services"
        className="inline-flex text-sm text-warm-muted hover:text-gold-text mb-6"
      >
        ← All services
      </Link>
      <AdminPageHeader title={service.name} description="Update service details and visibility." />
      <AdminCard className="p-6 md:p-8">
        <ServiceForm mode="edit" initial={service} />
      </AdminCard>
    </>
  );
}
