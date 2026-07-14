import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import AdminDashboardTabs, {
  type AdminGenerationRow,
  type AdminOrderRow,
  type AdminUserRow,
  type AdminTab,
} from "./AdminDashboardTabs";

export const dynamic = "force-dynamic";

type PageProps = {
  searchParams?: Promise<{
    tab?: string;
  }>;
};

function normalizeTab(tab: string | undefined): AdminTab {
  if (tab === "generations" || tab === "subscriptions") return tab;
  return "users";
}

export default async function AdminDashboardPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const supabase = createSupabaseAdminClient();

  const [profilesResult, generationsResult, ordersResult] = await Promise.all([
    supabase
      .from("profiles")
      .select("id, email, plan, created_at")
      .order("created_at", { ascending: false })
      .limit(100),
    supabase
      .from("generations")
      .select("id, user_id, product_name, channels, created_at")
      .order("created_at", { ascending: false })
      .limit(100),
    supabase
      .from("payment_orders")
      .select("id, user_id, user_email, plan, status, created_at")
      .order("created_at", { ascending: false })
      .limit(100),
  ]);

  if (profilesResult.error) {
    throw new Error(profilesResult.error.message);
  }

  if (generationsResult.error) {
    throw new Error(generationsResult.error.message);
  }

  if (ordersResult.error) {
    throw new Error(ordersResult.error.message);
  }

  const profiles = profilesResult.data ?? [];
  const emailByUserId = new Map(profiles.map((profile) => [profile.id, profile.email]));

  const users: AdminUserRow[] = profiles.map((profile) => ({
    id: profile.id,
    email: profile.email,
    plan: profile.plan,
    createdAt: profile.created_at,
  }));

  const generations: AdminGenerationRow[] = (generationsResult.data ?? []).map(
    (generation) => ({
      id: generation.id,
      user: emailByUserId.get(generation.user_id) || generation.user_id,
      productName: generation.product_name,
      channels: generation.channels ?? [],
      createdAt: generation.created_at,
    }),
  );

  const orders: AdminOrderRow[] = (ordersResult.data ?? []).map((order) => ({
    id: order.id,
    user: order.user_email || emailByUserId.get(order.user_id) || order.user_id,
    plan: order.plan,
    status: order.status,
    createdAt: order.created_at,
  }));

  return (
    <AdminDashboardTabs
      initialTab={normalizeTab(params?.tab)}
      users={users}
      generations={generations}
      orders={orders}
    />
  );
}
