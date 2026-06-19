import type { Metadata } from "next";
import Link from "next/link";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { AdminSetupRequired } from "@/components/admin/admin-setup-required";
import { StaffFilters } from "@/components/admin/staff-filters";
import { StaffList } from "@/components/admin/staff-list";
import { isAdminConfigured } from "@/lib/admin/auth";
import { listStaffAdmin } from "@/lib/admin/staff-cms";
import type { ContentStatus, StaffRole } from "@/lib/supabase/types";

export const metadata: Metadata = {
  title: "Staff",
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

export default async function AdminStaffPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  if (!isAdminConfigured()) return <AdminSetupRequired />;

  const params = await searchParams;
  const page = Math.max(1, Number(params.page) || 1);

  let result: Awaited<ReturnType<typeof listStaffAdmin>> | null = null;
  try {
    result = await listStaffAdmin({
      search: params.q,
      role: (params.role as StaffRole | "all") ?? "all",
      status: (params.status as ContentStatus | "all") ?? "active",
      page,
    });
  } catch {
    return <StaffSetupPrompt />;
  }

  return (
    <>
      <AdminPageHeader
        title="Staff"
        description="Manage team members shown on About, homepage, and bridal pages."
        action={
          <Link
            href="/admin/staff/new"
            className="inline-flex text-xs font-semibold uppercase tracking-wider px-4 py-2 rounded-sm bg-gold text-black hover:bg-champagne"
          >
            Add staff
          </Link>
        }
      />
      <StaffFilters searchParams={params} />
      <StaffList
        items={result.items}
        page={result.page}
        totalPages={result.totalPages}
        searchParams={params}
      />
    </>
  );
}
