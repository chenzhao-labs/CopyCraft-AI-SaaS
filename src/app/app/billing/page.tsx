"use client";

import { useEffect, useState } from "react";
import {
  BILLING_PLANS,
  formatAmount,
  getPlanAmountCents,
  type BillingCycle,
  type PaidPlan,
} from "@/lib/billing/plans";

type CurrentPlan = "free" | PaidPlan;

type PendingOrder = {
  id: string;
  plan: PaidPlan;
  planName: string;
  billing_cycle: BillingCycle;
  amount_cents: number;
  status: "pending" | "paid" | "canceled" | "failed";
  created_at: string;
};

type BillingInfo = {
  plan: PaidPlan;
  billingCycle: BillingCycle;
  amountCents: number;
  paidAt: string | null;
};

const PLAN_CARDS: Array<{
  id: CurrentPlan;
  name: string;
  description: string;
  features: string[];
}> = [
  {
    id: "free",
    name: "免费版",
    description: "适合学习和体验核心生成能力。",
    features: ["基础文案生成", "保存历史记录", "模拟支付体验"],
  },
  {
    id: "pro",
    name: BILLING_PLANS.pro.name,
    description: "适合个人持续生成营销文案。",
    features: ["无限模拟生成", "完整历史记录", "更高使用上限"],
  },
  {
    id: "team",
    name: BILLING_PLANS.team.name,
    description: "适合学习团队版套餐和后台订单流。",
    features: ["团队套餐体验", "后台订单管理", "后续可扩展成员席位"],
  },
];

function planLabel(plan: CurrentPlan) {
  if (plan === "free") return "免费版";
  return BILLING_PLANS[plan].name;
}

function isPaidPlanId(plan: CurrentPlan): plan is PaidPlan {
  return plan === "pro" || plan === "team";
}

export default function BillingPage() {
  const [currentPlan, setCurrentPlan] = useState<CurrentPlan>("free");
  const [billingInfo, setBillingInfo] = useState<BillingInfo | null>(null);
  const [billingCycle, setBillingCycle] = useState<BillingCycle>("monthly");
  const [pendingOrder, setPendingOrder] = useState<PendingOrder | null>(null);
  const [loadingPlan, setLoadingPlan] = useState(true);
  const [creatingPlan, setCreatingPlan] = useState<PaidPlan | null>(null);
  const [paying, setPaying] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    let ignore = false;

    async function loadPlan() {
      setLoadingPlan(true);
      setError("");

      try {
        const response = await fetch("/api/billing/current-plan", {
          cache: "no-store",
        });
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data?.error || "当前套餐加载失败。");
        }

        if (!ignore) {
          setCurrentPlan(data.plan || "free");
          setBillingInfo(data.billingInfo || null);
        }
      } catch (err) {
        if (!ignore) {
          setError(err instanceof Error ? err.message : "当前套餐加载失败。");
        }
      } finally {
        if (!ignore) {
          setLoadingPlan(false);
        }
      }
    }

    loadPlan();

    return () => {
      ignore = true;
    };
  }, []);

  async function createOrder(plan: PaidPlan) {
    setCreatingPlan(plan);
    setError("");
    setSuccess("");

    try {
      const response = await fetch("/api/billing/create-order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          plan,
          billingCycle,
        }),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.error || "订单创建失败。");
      }

      setPendingOrder(data.order);
    } catch (err) {
      setError(err instanceof Error ? err.message : "订单创建失败。");
    } finally {
      setCreatingPlan(null);
    }
  }

  async function mockPay() {
    if (!pendingOrder) return;

    setPaying(true);
    setError("");
    setSuccess("");

    try {
      const response = await fetch("/api/billing/mock-pay", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          orderId: pendingOrder.id,
        }),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.error || "模拟支付失败。");
      }

      setCurrentPlan(data.plan);
      setBillingInfo(data.billingInfo || null);
      setPendingOrder(null);
      setSuccess("模拟支付成功，套餐已升级。");
    } catch (err) {
      setError(err instanceof Error ? err.message : "模拟支付失败。");
    } finally {
      setPaying(false);
    }
  }

  return (
    <div className="mx-auto max-w-6xl space-y-8 p-8">
      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-slate-500">当前套餐</p>
            <h2 className="mt-1 text-2xl font-bold text-slate-900">
              {loadingPlan ? "加载中..." : planLabel(currentPlan)}
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              这是学习用模拟支付，不会产生真实扣款。
            </p>
            <div className="mt-4 grid gap-3 text-sm sm:grid-cols-3">
              <div>
                <p className="text-slate-400">计费周期</p>
                <p className="mt-1 font-semibold text-slate-800">
                  {billingInfo
                    ? billingInfo.billingCycle === "monthly"
                      ? "月付"
                      : "年付"
                    : "暂无"}
                </p>
              </div>
              <div>
                <p className="text-slate-400">本次金额</p>
                <p className="mt-1 font-semibold text-slate-800">
                  {billingInfo ? formatAmount(billingInfo.amountCents) : "暂无"}
                </p>
              </div>
              <div>
                <p className="text-slate-400">支付时间</p>
                <p className="mt-1 font-semibold text-slate-800">
                  {billingInfo?.paidAt
                    ? new Date(billingInfo.paidAt).toLocaleString("zh-CN")
                    : "暂无"}
                </p>
              </div>
            </div>
          </div>

          <div className="flex rounded-lg border border-slate-200 bg-slate-50 p-1">
            {(["monthly", "yearly"] as const).map((cycle) => (
              <button
                key={cycle}
                type="button"
                onClick={() => setBillingCycle(cycle)}
                className={`rounded-md px-4 py-2 text-sm font-medium transition-colors ${
                  billingCycle === cycle
                    ? "bg-brand-600 text-white"
                    : "text-slate-500 hover:bg-white"
                }`}
              >
                {cycle === "monthly" ? "月付" : "年付"}
              </button>
            ))}
          </div>
        </div>
      </section>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {success && (
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
          {success}
        </div>
      )}

      <section className="grid gap-6 md:grid-cols-3">
        {PLAN_CARDS.map((plan) => {
          const isCurrent = currentPlan === plan.id;
          const paidPlan = isPaidPlanId(plan.id) ? plan.id : null;
          const price = paidPlan
            ? getPlanAmountCents(paidPlan, billingCycle)
            : 0;

          return (
            <div
              key={plan.id}
              className={`flex flex-col rounded-xl border bg-white p-6 shadow-sm ${
                isCurrent ? "border-brand-500 ring-2 ring-brand-100" : "border-slate-200"
              }`}
            >
              <div className="flex-1">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-lg font-semibold text-slate-900">
                    {plan.name}
                  </h3>
                  {isCurrent && (
                    <span className="rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-semibold text-brand-700">
                      当前
                    </span>
                  )}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">
                  {plan.description}
                </p>

                <div className="mt-5">
                  <span className="text-3xl font-bold text-slate-900">
                    {formatAmount(price)}
                  </span>
                  <span className="ml-1 text-sm text-slate-400">
                    {paidPlan ? (billingCycle === "monthly" ? "/月" : "/年") : ""}
                  </span>
                </div>

                <ul className="mt-6 space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="text-sm text-slate-600">
                      <span className="mr-2 text-brand-600">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {paidPlan ? (
                <button
                  type="button"
                  disabled={isCurrent || creatingPlan !== null}
                  onClick={() => createOrder(paidPlan)}
                  className="mt-6 rounded-lg bg-brand-600 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {creatingPlan === plan.id
                    ? "创建订单中..."
                    : isCurrent
                      ? "已是当前套餐"
                      : "模拟购买"}
                </button>
              ) : (
                <button
                  type="button"
                  disabled
                  className="mt-6 rounded-lg bg-slate-100 px-4 py-3 text-sm font-semibold text-slate-500"
                >
                  免费使用
                </button>
              )}
            </div>
          );
        })}
      </section>

      {pendingOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-2xl">
            <div>
              <p className="text-sm font-medium text-slate-500">模拟支付订单</p>
              <h3 className="mt-1 text-xl font-bold text-slate-900">
                {pendingOrder.planName}
              </h3>
            </div>

            <dl className="mt-5 space-y-3 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-slate-400">订单号</dt>
                <dd className="font-mono text-xs text-slate-600">
                  {pendingOrder.id}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-slate-400">计费周期</dt>
                <dd className="text-slate-700">
                  {pendingOrder.billing_cycle === "monthly" ? "月付" : "年付"}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-slate-400">模拟金额</dt>
                <dd className="font-semibold text-slate-900">
                  {formatAmount(pendingOrder.amount_cents)}
                </dd>
              </div>
            </dl>

            <div className="mt-5 rounded-lg border border-dashed border-slate-300 bg-slate-50 p-5 text-center">
              <p className="text-sm font-medium text-slate-700">这里模拟微信/支付宝支付页</p>
              <p className="mt-1 text-xs text-slate-400">
                学习阶段不用真实收款，点击下面按钮代表支付成功。
              </p>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setPendingOrder(null)}
                className="rounded-lg border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
              >
                取消
              </button>
              <button
                type="button"
                onClick={mockPay}
                disabled={paying}
                className="rounded-lg bg-brand-600 px-4 py-3 text-sm font-semibold text-white hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {paying ? "处理中..." : "我已完成支付"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
