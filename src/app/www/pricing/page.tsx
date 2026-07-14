"use client";

import { useState } from "react";
import Link from "next/link";
import { PLANS, FAQ_ITEMS } from "@/lib/mock-data";

/* ------------------------------------------------------------------ */
/*  Inline SVG icons                                                   */
/* ------------------------------------------------------------------ */

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function MinusIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  );
}

function ChevronDownIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

function ArrowRightIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Feature comparison rows                                            */
/* ------------------------------------------------------------------ */

const COMPARISON_ROWS = [
  { feature: "生成次数", free: "5 次/天", pro: "无限", team: "无限" },
  { feature: "语气与渠道", free: "基础", pro: "全部", team: "全部" },
  { feature: "历史记录", free: "7 天", pro: "30 天", team: "团队共享" },
  { feature: "导出 (PDF/DOCX)", free: false, pro: true, team: true },
  { feature: "AI 模型", free: "快速", pro: "高级", team: "高级" },
  { feature: "团队席位", free: "1", pro: "1", team: "5" },
  { feature: "管理后台", free: false, pro: false, team: true },
  { feature: "API 访问", free: false, pro: false, team: true },
  { feature: "客服支持", free: "社区", pro: "优先", team: "专属" },
];

/* ------------------------------------------------------------------ */
/*  FAQ Accordion                                                      */
/* ------------------------------------------------------------------ */

function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="mx-auto max-w-3xl divide-y divide-border">
      {FAQ_ITEMS.map((item, i) => {
        const isOpen = openIndex === i;
        return (
          <div key={i} className="py-5">
            <button
              onClick={() => setOpenIndex(isOpen ? null : i)}
              className="flex w-full items-center justify-between gap-4 text-left focus:outline-none group"
            >
              <span className="text-base font-semibold text-slate-900 group-hover:text-brand-600 transition-colors">
                {item.q}
              </span>
              <ChevronDownIcon
                className={`h-5 w-5 shrink-0 text-slate-400 transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            <div
              className={`grid transition-all duration-200 ease-in-out ${
                isOpen ? "grid-rows-[1fr] opacity-100 mt-3" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="text-sm leading-relaxed text-slate-500">
                  {item.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function PricingPage() {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <>
      {/* ============================================================== */}
      {/*  Hero                                                          */}
      {/* ============================================================== */}
      <section className="aurora-bg">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-20 pb-16 sm:pt-28 sm:pb-20 text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            简单、透明的定价
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-lg text-slate-500">
            免费开始，按需升级。无隐藏费用，无意外。
          </p>

          {/* Toggle */}
          <div className="mt-10 flex items-center justify-center gap-4">
            <span
              className={`text-sm font-medium transition-colors ${
                !isYearly ? "text-slate-900" : "text-slate-400"
              }`}
            >
              月付
            </span>
            <button
              onClick={() => setIsYearly(!isYearly)}
              className={`relative inline-flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 ${
                isYearly ? "bg-brand-600" : "bg-slate-200"
              }`}
              role="switch"
              aria-checked={isYearly}
            >
              <span
                className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition-transform duration-200 ${
                  isYearly ? "translate-x-5" : "translate-x-0.5"
                }`}
              />
            </button>
            <span
              className={`text-sm font-medium transition-colors ${
                isYearly ? "text-slate-900" : "text-slate-400"
              }`}
            >
              年付
              <span className="ml-1.5 rounded-full bg-green-100 px-2 py-0.5 text-xs font-semibold text-green-700">
                省 17%
              </span>
            </span>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/*  Plan Cards                                                    */}
      {/* ============================================================== */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-3">
            {PLANS.map((plan) => {
              const isHighlighted = plan.highlighted;
              const price = isYearly ? plan.priceYearly : plan.priceMonthly;
              return (
                <div
                  key={plan.id}
                  className={`relative flex flex-col rounded-2xl border p-8 ${
                    isHighlighted
                      ? "border-brand-500 bg-white shadow-xl shadow-brand-500/10 ring-2 ring-brand-500/20"
                      : "border-border bg-white shadow-sm"
                  }`}
                >
                  {isHighlighted && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand-600 px-4 py-1 text-xs font-semibold text-white shadow-md">
                      最受欢迎
                    </div>
                  )}

                  <h3 className="text-xl font-bold text-slate-900">
                    {plan.name}
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    {plan.description}
                  </p>

                  <div className="mt-6 mb-8">
                    <span className="text-4xl font-extrabold text-slate-900">
                      ${price}
                    </span>
                    <span className="text-sm text-slate-400">
                      {isYearly ? "/年" : "/月"}
                    </span>
                  </div>

                  <ul className="space-y-3 mb-8 flex-1">
                    {plan.features.map((f) => (
                      <li
                        key={f}
                        className="flex items-start gap-2.5 text-sm text-slate-600"
                      >
                        <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={plan.id === "team" ? "mailto:sales@copycraft.ai" : "/app/register"}
                    className={`block w-full rounded-xl px-6 py-3 text-center text-sm font-semibold transition-colors ${
                      isHighlighted
                        ? "bg-brand-600 text-white hover:bg-brand-700 shadow-md"
                        : plan.id === "team"
                          ? "border-2 border-brand-200 text-brand-700 hover:bg-brand-50"
                          : "border border-slate-200 text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    {plan.cta}
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/*  Feature Comparison Table                                       */}
      {/* ============================================================== */}
      <section className="bg-surface-alt py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-2xl font-bold text-slate-900 sm:text-3xl mb-12">
            方案对比
          </h2>

          <div className="overflow-x-auto rounded-2xl border border-border bg-white shadow-sm">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-border bg-surface">
                  <th className="px-6 py-4 font-semibold text-slate-900">
                    功能
                  </th>
                  <th className="px-6 py-4 font-semibold text-slate-900">
                    免费版
                  </th>
                  <th className="px-6 py-4 font-semibold text-brand-600">
                    专业版
                  </th>
                  <th className="px-6 py-4 font-semibold text-slate-900">
                    团队版
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {COMPARISON_ROWS.map((row) => (
                  <tr
                    key={row.feature}
                    className="hover:bg-slate-50 transition-colors"
                  >
                    <td className="px-6 py-4 font-medium text-slate-700">
                      {row.feature}
                    </td>
                    <td className="px-6 py-4 text-slate-500">
                      {typeof row.free === "boolean" ? (
                        row.free ? (
                          <CheckIcon className="h-5 w-5 text-brand-500" />
                        ) : (
                          <MinusIcon className="h-5 w-5 text-slate-300" />
                        )
                      ) : (
                        row.free
                      )}
                    </td>
                    <td className="px-6 py-4 text-slate-500 bg-brand-50/50">
                      {typeof row.pro === "boolean" ? (
                        row.pro ? (
                          <CheckIcon className="h-5 w-5 text-brand-500" />
                        ) : (
                          <MinusIcon className="h-5 w-5 text-slate-300" />
                        )
                      ) : (
                        row.pro
                      )}
                    </td>
                    <td className="px-6 py-4 text-slate-500">
                      {typeof row.team === "boolean" ? (
                        row.team ? (
                          <CheckIcon className="h-5 w-5 text-brand-500" />
                        ) : (
                          <MinusIcon className="h-5 w-5 text-slate-300" />
                        )
                      ) : (
                        row.team
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ============================================================== */}
      {/*  FAQ                                                            */}
      {/* ============================================================== */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
              常见问题
            </h2>
            <p className="mt-3 text-slate-500">
              关于 CopyCraft 定价和方案的一切。
            </p>
          </div>
          <FaqAccordion />
        </div>
      </section>
    </>
  );
}
