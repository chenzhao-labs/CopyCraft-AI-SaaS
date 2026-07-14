import { type ReactNode } from "react";
import { requireAdminProfile } from "@/lib/auth/admin";
import AdminShell from "./AdminShell";

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const { profile } = await requireAdminProfile();

  return (
    <AdminShell adminEmail={profile.email} adminName={profile.name}>
      {children}
    </AdminShell>
  );
}
