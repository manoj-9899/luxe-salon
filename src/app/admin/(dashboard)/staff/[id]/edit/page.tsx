import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdminCard } from "@/components/admin/admin-card";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { AdminSetupRequired } from "@/components/admin/admin-setup-required";
import { StaffForm } from "@/components/admin/staff-form";
import { isAdminConfigured } from "@/lib/admin/auth";
import { getStaffById, type StaffAdminRow } from "@/lib/admin/staff-cms";

export const metadata: Metadata = {
  title: "Edit staff",
  robots: { index: false, follow: false },
};

function StaffSetupPrompt() {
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

export default async function AdminEditStaffPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  if (!isAdminConfigured()) return <AdminSetupRequired />;

  const { id } = await params;

  let staff: StaffAdminRow | null = null;
  try {
    staff = await getStaffById(id);
  } catch {
    return <StaffSetupPrompt />;
  }

  if (!staff) notFound();

  return (
    <>
      <Link
        href="/admin/staff"
        className="inline-flex text-sm text-warm-muted hover:text-gold-text mb-6"
      >
        ← All staff
      </Link>
      <AdminPageHeader title={staff.fullName} description="Edit staff profile and visibility." />
      <AdminCard className="p-6 md:p-8">
        <StaffForm mode="edit" initial={staff} />
      </AdminCard>
    </>
  );
}
