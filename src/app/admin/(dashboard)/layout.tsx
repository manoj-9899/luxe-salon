import { redirect } from "next/navigation";
import { AdminShell } from "@/components/admin/admin-shell";
import { isAuthConfigured } from "@/lib/auth/config";
import { requireRoleForPath } from "@/lib/auth/rbac";

export default async function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  if (!isAuthConfigured()) {
    redirect("/auth/login?next=/admin");
  }

  await requireRoleForPath(["admin"], "/admin");

  return <AdminShell>{children}</AdminShell>;
}
