import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function GET() {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "请先登录。" }, { status: 401 });
  }

  const { data, error } = await supabase
    .from("profiles")
    .select("plan")
    .eq("id", user.id)
    .maybeSingle();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  const { data: latestPaidOrder, error: orderError } = await supabase
    .from("payment_orders")
    .select("plan, billing_cycle, amount_cents, paid_at")
    .eq("user_id", user.id)
    .eq("status", "paid")
    .order("paid_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (orderError) {
    return NextResponse.json({ error: orderError.message }, { status: 500 });
  }

  return NextResponse.json({
    plan: data?.plan || "free",
    billingInfo: latestPaidOrder
      ? {
          plan: latestPaidOrder.plan,
          billingCycle: latestPaidOrder.billing_cycle,
          amountCents: latestPaidOrder.amount_cents,
          paidAt: latestPaidOrder.paid_at,
        }
      : null,
  });
}
