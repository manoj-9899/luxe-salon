import type { Metadata } from "next";
import Link from "next/link";
import { AdminCard } from "@/components/admin/admin-card";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { AdminSetupRequired } from "@/components/admin/admin-setup-required";
import { StaffForm } from "@/components/admin/staff-form";
import { isAdminConfigured } from "@/lib/admin/auth";

export const metadata: Metadata = {
  title: "New staff member",
  robots: { index: false, follow: false },
};

export default function AdminNewStaffPage() {
  if (!isAdminConfigured()) return <AdminSetupRequired />;

  return (
    <>
      <Link
        href="/admin/staff"
        className="inline-flex text-sm text-warm-muted hover:text-gold-text mb-6"
      >
        ← All staff
      </Link>
      <AdminPageHeader title="New staff member" description="Add a team member to your public site." />
      <AdminCard className="p-6 md:p-8">
        <StaffForm mode="create" />
      </AdminCard>
    </>
  );
}
