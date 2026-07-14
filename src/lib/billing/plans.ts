export type PaidPlan = "pro" | "team";
export type BillingCycle = "monthly" | "yearly";

export const BILLING_PLANS: Record<
  PaidPlan,
  {
    name: string;
    monthlyAmountCents: number;
    yearlyAmountCents: number;
  }
> = {
  pro: {
    name: "专业版",
    monthlyAmountCents: 1900,
    yearlyAmountCents: 19000,
  },
  team: {
    name: "团队版",
    monthlyAmountCents: 4900,
    yearlyAmountCents: 49000,
  },
};

export function isPaidPlan(value: unknown): value is PaidPlan {
  return value === "pro" || value === "team";
}

export function isBillingCycle(value: unknown): value is BillingCycle {
  return value === "monthly" || value === "yearly";
}

export function getPlanAmountCents(plan: PaidPlan, cycle: BillingCycle) {
  const config = BILLING_PLANS[plan];
  return cycle === "yearly"
    ? config.yearlyAmountCents
    : config.monthlyAmountCents;
}

export function formatAmount(amountCents: number) {
  return `¥${(amountCents / 100).toFixed(2)}`;
}
