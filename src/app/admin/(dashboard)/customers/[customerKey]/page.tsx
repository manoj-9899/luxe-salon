import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CustomerDetail } from "@/components/admin/customer-detail";
import { isAdminConfigured } from "@/lib/admin/auth";
import { getCustomerByKey } from "@/lib/admin/customers";

export const metadata: Metadata = {
  title: "Customer",
  robots: { index: false, follow: false },
};

export default async function AdminCustomerDetailPage({
  params,
}: {
  params: Promise<{ customerKey: string }>;
}) {
  const { customerKey } = await params;

  if (!isAdminConfigured()) {
    return (
      <div className="max-w-lg">
        <h1 className="font-display text-2xl text-warm-900 mb-3">Setup required</h1>
        <p className="text-sm text-warm-muted leading-relaxed">
          Add <code className="text-xs bg-warm-100 px-1 py-0.5 rounded">NEXT_PUBLIC_SUPABASE_ANON_KEY</code> and
          run <code className="text-xs bg-warm-100 px-1 py-0.5 rounded">npm run db:seed-admin</code>, then sign in at{" "}
          <code className="text-xs bg-warm-100 px-1 py-0.5 rounded">/auth/login</code>.
        </p>
      </div>
    );
  }

  const customer = await getCustomerByKey(decodeURIComponent(customerKey));

  if (!customer) {
    notFound();
  }

  return (
    <>
      <Link
        href="/admin/customers"
        className="inline-flex text-sm text-warm-muted hover:text-gold-text mb-6"
      >
        ← All customers
      </Link>
      <CustomerDetail customer={customer} />
    </>
  );
}
