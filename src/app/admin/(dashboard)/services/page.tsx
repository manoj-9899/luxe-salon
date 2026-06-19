import type { Metadata } from "next";
import Link from "next/link";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { AdminSetupRequired } from "@/components/admin/admin-setup-required";
import { ServicesFilters } from "@/components/admin/services-filters";
import { ServicesList } from "@/components/admin/services-list";
import { isAdminConfigured } from "@/lib/admin/auth";
import { listServicesAdmin } from "@/lib/admin/services-cms";
import type { ContentStatus, ServiceCategory } from "@/lib/supabase/types";

export const metadata: Metadata = {
  title: "Services",
  robots: { index: false, follow: false },
};

function ServicesSetupPrompt() {
  return (
    <div className="max-w-lg">
      <h1 className="font-display text-2xl text-warm-900 mb-3">Database setup required</h1>
      <p className="text-sm text-warm-muted leading-relaxed">
        Run migration <code className="text-xs bg-warm-100 px-1 py-0.5 rounded">003_content_management.sql</code> in
        Supabase, then <code className="text-xs bg-warm-100 px-1 py-0.5 rounded">npm run db:seed</code>.
      </p>
    </div>
  );
}

export default async function AdminServicesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  if (!isAdminConfigured()) return <AdminSetupRequired />;

  const params = await searchParams;
  const page = Math.max(1, Number(params.page) || 1);

  let result: Awaited<ReturnType<typeof listServicesAdmin>> | null = null;
  try {
    result = await listServicesAdmin({
      search: params.q,
      category: (params.category as ServiceCategory | "all") ?? "all",
      status: (params.status as ContentStatus | "all") ?? "all",
      page,
    });
  } catch {
    return <ServicesSetupPrompt />;
  }

  return (
    <>
      <AdminPageHeader
        title="Services"
        description="Manage salon services shown on your website, booking flow, and service pages."
        action={
          <Link
            href="/admin/services/new"
            className="inline-flex text-xs font-semibold uppercase tracking-wider px-4 py-2 rounded-sm bg-gold text-black hover:bg-champagne"
          >
            Add service
          </Link>
        }
      />
      <ServicesFilters searchParams={params} />
      <ServicesList
        items={result.items}
        page={result.page}
        totalPages={result.totalPages}
        searchParams={params}
      />
    </>
  );
}
