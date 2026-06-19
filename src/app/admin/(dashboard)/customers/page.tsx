import type { Metadata } from "next";
import { CustomersList } from "@/components/admin/customers-list";
import { isAdminConfigured } from "@/lib/admin/auth";
import { listCustomers } from "@/lib/admin/customers";

export const metadata: Metadata = {
  title: "Customers",
  robots: { index: false, follow: false },
};

export default async function AdminCustomersPage() {
  if (!isAdminConfigured()) {
    return (
      <div className="max-w-lg">
        <h1 className="font-display text-2xl text-warm-900 mb-3">Setup required</h1>
        <p className="text-sm text-warm-muted leading-relaxed">
          Add <code className="text-xs bg-warm-100 px-1 py-0.5 rounded">ADMIN_PASSWORD</code> to
          your environment variables, then restart the app.
        </p>
      </div>
    );
  }

  const customers = await listCustomers();

  return (
    <>
      <div className="mb-8">
        <h1 className="font-display text-3xl text-warm-900">Customers</h1>
        <p className="text-sm text-warm-muted mt-2">
          Unique customers aggregated from all inquiries. Matched by email first, then phone number.
        </p>
      </div>
      <CustomersList customers={customers} />
    </>
  );
}
