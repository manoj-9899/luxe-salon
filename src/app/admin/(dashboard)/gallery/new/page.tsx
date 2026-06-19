import type { Metadata } from "next";
import Link from "next/link";
import { AdminCard } from "@/components/admin/admin-card";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { AdminSetupRequired } from "@/components/admin/admin-setup-required";
import { GalleryForm } from "@/components/admin/gallery-form";
import { isAdminConfigured } from "@/lib/admin/auth";

export const metadata: Metadata = {
  title: "Upload image",
  robots: { index: false, follow: false },
};

export default function AdminNewGalleryPage() {
  if (!isAdminConfigured()) return <AdminSetupRequired />;

  return (
    <>
      <Link
        href="/admin/gallery"
        className="inline-flex text-sm text-warm-muted hover:text-gold-text mb-6"
      >
        ← Gallery
      </Link>
      <AdminPageHeader title="Upload image" description="Add a new image to your salon portfolio." />
      <AdminCard className="p-6 md:p-8">
        <GalleryForm mode="create" />
      </AdminCard>
    </>
  );
}
