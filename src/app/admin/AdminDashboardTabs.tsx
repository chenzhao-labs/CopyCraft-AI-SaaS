"use client";

import { useMemo, useState } from "react";
import { BILLING_PLANS, type PaidPlan } from "@/lib/billing/plans";

export type AdminTab = "users" | "generations" | "subscriptions";

export type AdminUserRow = {
  id: string;
  email: string;
  plan: "free" | PaidPlan;
  createdAt: string;
};

export type AdminGenerationRow = {
  id: string;
  user: string;
  productName: string;
  channels: string[];
  createdAt: string;
};

export type AdminOrderRow = {
  id: string;
  user: string;
  plan: PaidPlan;
  status: "pending" | "paid" | "canceled" | "failed";
  createdAt: string;
};

const TABS: Array<{ id: AdminTab; label: string }> = [
  { id: "users", label: "用户列表" },
  { id: "generations", label: "生成记录" },
  { id: "subscriptions", label: "订阅状态" },
];

function formatDate(date: string) {
  return new Date(date).toLocaleString("zh-CN", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function planLabel(plan: "free" | PaidPlan) {
  if (plan === "free") return "免费版";
  return BILLING_PLANS[plan].name;
}

function planBadgeClass(plan: "free" | PaidPlan) {
  if (plan === "pro") return "bg-brand-50 text-brand-700";
  if (plan === "team") return "bg-accent-50 text-accent-700";
  return "bg-slate-100 text-slate-600";
}

function statusLabel(status: AdminOrderRow["status"]) {
  const labels = {
    pending: "待支付",
    paid: "已支付",
    canceled: "已取消",
    failed: "失败",
  };

  return labels[status];
}

function statusBadgeClass(status: AdminOrderRow["status"]) {
  if (status === "paid") return "bg-emerald-50 text-emerald-700";
  if (status === "pending") return "bg-amber-50 text-amber-700";
  if (status === "failed") return "bg-red-50 text-red-700";
  return "bg-slate-100 text-slate-600";
}

function Badge({
  children,
  className,
}: {
  children: React.ReactNode;
  className: string;
}) {
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${className}`}
    >
      {children}
    </span>
  );
}

function EmptyRow({ colSpan, text }: { colSpan: number; text: string }) {
  return (
    <tr>
      <td colSpan={colSpan} className="px-6 py-12 text-center text-sm text-slate-400">
        {text}
      </td>
    </tr>
  );
}

function SummaryCard({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <p className="text-sm text-slate-500">{label}</p>
      <p className="mt-1 text-2xl font-bold text-slate-900">{value}</p>
    </div>
  );
}

export default function AdminDashboardTabs({
  initialTab,
  users,
  generations,
  orders,
}: {
  initialTab: AdminTab;
  users: AdminUserRow[];
  generations: AdminGenerationRow[];
  orders: AdminOrderRow[];
}) {
  const [activeTab, setActiveTab] = useState<AdminTab>(initialTab);

  const paidOrderCount = useMemo(
    () => orders.filter((order) => order.status === "paid").length,
    [orders],
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">
            后台管理
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            当前页面展示 Supabase 中的真实用户、生成记录和订阅订单。
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <SummaryCard label="用户总数" value={users.length} />
        <SummaryCard label="生成记录" value={generations.length} />
        <SummaryCard label="已支付订单" value={paidOrderCount} />
      </div>

      <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-100 px-6 pt-4">
          <div className="flex gap-2" role="tablist" aria-label="后台数据分类">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-t-lg px-4 py-3 text-sm font-semibold transition-colors ${
                  activeTab === tab.id
                    ? "bg-brand-50 text-brand-700"
                    : "text-slate-500 hover:bg-slate-50 hover:text-slate-700"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {activeTab === "users" && (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">
                <tr>
                  <th className="px-6 py-4">Email</th>
                  <th className="px-6 py-4">套餐</th>
                  <th className="px-6 py-4">创建时间</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {users.length === 0 ? (
                  <EmptyRow colSpan={3} text="暂无用户。" />
                ) : (
                  users.map((user) => (
                    <tr key={user.id} className="hover:bg-slate-50/70">
                      <td className="px-6 py-4 font-medium text-slate-900">
                        {user.email}
                      </td>
                      <td className="px-6 py-4">
                        <Badge className={planBadgeClass(user.plan)}>
                          {planLabel(user.plan)}
                        </Badge>
                      </td>
                      <td className="px-6 py-4 text-slate-500">
                        {formatDate(user.createdAt)}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === "generations" && (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">
                <tr>
                  <th className="px-6 py-4">用户</th>
                  <th className="px-6 py-4">产品名</th>
                  <th className="px-6 py-4">渠道</th>
                  <th className="px-6 py-4">创建时间</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {generations.length === 0 ? (
                  <EmptyRow colSpan={4} text="暂无生成记录。" />
                ) : (
                  generations.map((generation) => (
                    <tr key={generation.id} className="hover:bg-slate-50/70">
                      <td className="px-6 py-4 font-medium text-slate-900">
                        {generation.user}
                      </td>
                      <td className="px-6 py-4 text-slate-700">
                        {generation.productName}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex flex-wrap gap-2">
                          {generation.channels.length === 0 ? (
                            <span className="text-slate-400">-</span>
                          ) : (
                            generation.channels.map((channel) => (
                              <Badge
                                key={`${generation.id}-${channel}`}
                                className="bg-brand-50 text-brand-700"
                              >
                                {channel}
                              </Badge>
                            ))
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-slate-500">
                        {formatDate(generation.createdAt)}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === "subscriptions" && (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wider text-slate-400">
                <tr>
                  <th className="px-6 py-4">用户</th>
                  <th className="px-6 py-4">套餐</th>
                  <th className="px-6 py-4">支付状态</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {orders.length === 0 ? (
                  <EmptyRow colSpan={3} text="暂无订阅订单。" />
                ) : (
                  orders.map((order) => (
                    <tr key={order.id} className="hover:bg-slate-50/70">
                      <td className="px-6 py-4 font-medium text-slate-900">
                        {order.user}
                      </td>
                      <td className="px-6 py-4">
                        <Badge className={planBadgeClass(order.plan)}>
                          {planLabel(order.plan)}
                        </Badge>
                      </td>
                      <td className="px-6 py-4">
                        <Badge className={statusBadgeClass(order.status)}>
                          {statusLabel(order.status)}
                        </Badge>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
