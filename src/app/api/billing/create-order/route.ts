import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import {
  BILLING_PLANS,
  getPlanAmountCents,
  isBillingCycle,
  isPaidPlan,
  type BillingCycle,
} from "@/lib/billing/plans";

export async function POST(request: Request) {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "请先登录。" }, { status: 401 });
  }

  const body = await request.json();
  const plan = body?.plan;
  const cycle = (body?.billingCycle || "monthly") as BillingCycle;

  if (!isPaidPlan(plan)) {
    return NextResponse.json({ error: "请选择有效套餐。" }, { status: 400 });
  }

  if (!isBillingCycle(cycle)) {
    return NextResponse.json({ error: "请选择有效计费周期。" }, { status: 400 });
  }

  const amountCents = getPlanAmountCents(plan, cycle);

  const { data, error } = await supabase
    .from("payment_orders")
    .insert({
      user_id: user.id,
      user_email: user.email || "",
      plan,
      billing_cycle: cycle,
      amount_cents: amountCents,
      status: "pending",
      provider: "mock",
    })
    .select("id, plan, billing_cycle, amount_cents, status, created_at")
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({
    order: {
      ...data,
      planName: BILLING_PLANS[plan].name,
    },
  });
}
