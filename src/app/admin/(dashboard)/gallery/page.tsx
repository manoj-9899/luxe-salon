import type { Metadata } from "next";
import Link from "next/link";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { AdminSetupRequired } from "@/components/admin/admin-setup-required";
import { GalleryFilters } from "@/components/admin/gallery-filters";
import { GalleryList } from "@/components/admin/gallery-list";
import { isAdminConfigured } from "@/lib/admin/auth";
import { listGalleryAdmin } from "@/lib/admin/gallery-cms";
import type { ContentStatus, GalleryCategory } from "@/lib/supabase/types";

export const metadata: Metadata = {
  title: "Gallery",
  robots: { index: false, follow: false },
};

function GallerySetupPrompt() {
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

export default async function AdminGalleryPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  if (!isAdminConfigured()) return <AdminSetupRequired />;

  const params = await searchParams;
  const page = Math.max(1, Number(params.page) || 1);

  let result: Awaited<ReturnType<typeof listGalleryAdmin>> | null = null;
  try {
    result = await listGalleryAdmin({
      search: params.q,
      category: (params.category as GalleryCategory | "all") ?? "all",
      featured: (params.featured as "all" | "yes" | "no") ?? "all",
      status: (params.status as "active" | "inactive" | "all") ?? "active",
      page,
    });
  } catch {
    return <GallerySetupPrompt />;
  }

  return (
    <>
      <AdminPageHeader
        title="Gallery"
        description="Manage portfolio images on your gallery and homepage."
        action={
          <Link
            href="/admin/gallery/new"
            className="inline-flex text-xs font-semibold uppercase tracking-wider px-4 py-2 rounded-sm bg-gold text-black hover:bg-champagne"
          >
            Add image
          </Link>
        }
      />
      <GalleryFilters searchParams={params} />
      <GalleryList
        items={result.items}
        page={result.page}
        totalPages={result.totalPages}
        searchParams={params}
      />
    </>
  );
}
