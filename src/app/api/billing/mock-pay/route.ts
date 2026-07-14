import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "请先登录。" }, { status: 401 });
  }

  const body = await request.json();
  const orderId = typeof body?.orderId === "string" ? body.orderId : "";

  if (!orderId) {
    return NextResponse.json({ error: "缺少订单 ID。" }, { status: 400 });
  }

  const { data: order, error: orderError } = await supabase
    .from("payment_orders")
    .select("id, user_id, plan, billing_cycle, amount_cents, status, paid_at")
    .eq("id", orderId)
    .eq("user_id", user.id)
    .maybeSingle();

  if (orderError) {
    return NextResponse.json({ error: orderError.message }, { status: 500 });
  }

  if (!order) {
    return NextResponse.json({ error: "订单不存在。" }, { status: 404 });
  }

  const paidAt = order.paid_at || new Date().toISOString();

  if (order.status === "paid") {
    return NextResponse.json({
      plan: order.plan,
      status: "paid",
      billingInfo: {
        plan: order.plan,
        billingCycle: order.billing_cycle,
        amountCents: order.amount_cents,
        paidAt,
      },
    });
  }

  if (order.status !== "pending") {
    return NextResponse.json({ error: "订单状态不能支付。" }, { status: 400 });
  }

  const { error: paymentError } = await supabase
    .from("payment_orders")
    .update({
      status: "paid",
      paid_at: paidAt,
    })
    .eq("id", order.id)
    .eq("user_id", user.id);

  if (paymentError) {
    return NextResponse.json({ error: paymentError.message }, { status: 500 });
  }

  const { error: profileError } = await supabase
    .from("profiles")
    .update({ plan: order.plan })
    .eq("id", user.id);

  if (profileError) {
    return NextResponse.json({ error: profileError.message }, { status: 500 });
  }

  return NextResponse.json({
    plan: order.plan,
    status: "paid",
    billingInfo: {
      plan: order.plan,
      billingCycle: order.billing_cycle,
      amountCents: order.amount_cents,
      paidAt,
    },
  });
}
