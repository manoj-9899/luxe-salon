import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdminCard } from "@/components/admin/admin-card";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { AdminSetupRequired } from "@/components/admin/admin-setup-required";
import { GalleryForm } from "@/components/admin/gallery-form";
import { isAdminConfigured } from "@/lib/admin/auth";
import { getGalleryById } from "@/lib/admin/gallery-cms";

export const metadata: Metadata = {
  title: "Edit gallery image",
  robots: { index: false, follow: false },
};

export default async function AdminEditGalleryPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  if (!isAdminConfigured()) return <AdminSetupRequired />;

  const { id } = await params;
  const item = await getGalleryById(id);
  if (!item) notFound();

  return (
    <>
      <Link
        href="/admin/gallery"
        className="inline-flex text-sm text-warm-muted hover:text-gold-text mb-6"
      >
        ← Gallery
      </Link>
      <AdminPageHeader title="Edit image" description={item.title} />
      <AdminCard className="p-6 md:p-8">
        <GalleryForm mode="edit" initial={item} />
      </AdminCard>
    </>
  );
}
