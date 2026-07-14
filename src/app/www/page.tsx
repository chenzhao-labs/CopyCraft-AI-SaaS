import Link from "next/link";
import { PLANS, CHANNELS, SAMPLE_RESULT } from "@/lib/mock-data";
import { FormattedContent } from "@/components/FormattedContent";

/* ------------------------------------------------------------------ */
/*  Reusable inline SVG icons                                          */
/* ------------------------------------------------------------------ */

function SparklesIcon({ className }: { className?: string }) {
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
      <path d="M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5z" />
      <path d="M5 19l.5 1.5L7 21l-1.5.5L5 23l-.5-1.5L3 21l1.5-.5z" />
      <path d="M19 3l.3 1L20 4.3l-1 .3L19 5l-.3-1L18 3.7l1-.3z" />
    </svg>
  );
}

function ZapIcon({ className }: { className?: string }) {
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
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  );
}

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

function PlayIcon({ className }: { className?: string }) {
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
      <circle cx="12" cy="12" r="10" />
      <polygon points="10 8 16 12 10 16 10 8" fill="currentColor" stroke="none" />
    </svg>
  );
}

function StarFilledIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="currentColor"
      stroke="none"
    >
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Channel-specific inline icons (mapped from CHANNELS mock data)     */
/* ------------------------------------------------------------------ */

const CHANNEL_ICON_MAP: Record<string, React.ReactNode> = {
  Layout: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </svg>
  ),
  Share2: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="18" cy="5" r="3" />
      <circle cx="6" cy="12" r="3" />
      <circle cx="18" cy="19" r="3" />
      <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
      <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
    </svg>
  ),
  Mail: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="M22 4L12 13L2 4" />
    </svg>
  ),
  Search: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" />
      <path d="M21 21l-4.35-4.35" />
    </svg>
  ),
  Image: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
      <circle cx="9" cy="9" r="2" />
      <path d="M21 15l-3.09-3.09a2 2 0 00-2.82 0L6 21" />
    </svg>
  ),
  FileText: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
      <polyline points="10 9 9 9 8 9" />
    </svg>
  ),
  Package: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 16V8a2 2 0 00-1-1.73L13 2.27a2 2 0 00-2 0L4 6.27A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z" />
      <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
      <line x1="12" y1="22.08" x2="12" y2="12" />
    </svg>
  ),
  Video: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="23 7 16 12 23 17 23 7" />
      <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
    </svg>
  ),
};

/* ------------------------------------------------------------------ */
/*  Trusted-by company names                                           */
/* ------------------------------------------------------------------ */

const TRUSTED_BY = ["Meridian", "LaunchKit", "DevFlow", "ScaleUp", "PixelLab"];

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function HomePage() {
  return (
    <>
      {/* ================================================================ */}
      {/*  Hero                                                            */}
      {/* ================================================================ */}
      <section className="aurora-bg">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-20 pb-24 sm:pt-28 sm:pb-32 lg:pt-36 lg:pb-40 text-center">
          {/* Floating stats badge */}
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white/80 backdrop-blur px-4 py-1.5 text-sm font-medium text-brand-700 shadow-sm">
            <ZapIcon className="h-4 w-4 text-amber-500" />
            已生成 28K+ 文案
          </div>

          <h1 className="mx-auto max-w-4xl text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            AI 营销文案{" "}
            <span className="gradient-text">真正能转化的</span>
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-slate-500 sm:text-xl text-balance">
            告别空白页，选择渠道，设定语气，描述你的产品
          </p>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-slate-500 sm:text-xl text-balance">
            CopyCraft 在几秒内生成可直接发布的营销文案
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/app/register"
              className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-brand-500/25 hover:bg-brand-700 transition-colors"
            >
              免费开始
              <ArrowRightIcon className="h-5 w-5" />
            </Link>
            <Link
              href="#demo"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-8 py-3.5 text-base font-semibold text-slate-700 hover:bg-slate-50 hover:border-slate-300 transition-colors"
            >
              <PlayIcon className="h-5 w-5" />
              观看演示
            </Link>
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/*  Trusted By                                                      */}
      {/* ================================================================ */}
      <section className="border-y border-border bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs font-semibold uppercase tracking-widest text-slate-400 mb-8">
            这些团队在使用
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
            {TRUSTED_BY.map((name) => (
              <span
                key={name}
                className="text-xl font-bold text-slate-300 sm:text-2xl select-none"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/*  How It Works                                                    */}
      {/* ================================================================ */}
      <section className="bg-grid py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              工作原理
            </h2>
            <p className="mt-4 text-lg text-slate-500 max-w-2xl mx-auto">
              从创意到发布文案，只需三步。无需提示词工程。
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                step: 1,
                title: "选择渠道",
                desc: "选择文案投放的平台 —— 落地页、广告、邮件、社交媒体等。每个渠道都有优化的模板。",
              },
              {
                step: 2,
                title: "设定语气与场景",
                desc: "选择语气（专业、幽默、紧迫……）并描述你的产品。AI 会调整表达风格以匹配你的品牌。",
              },
              {
                step: 3,
                title: "生成与发布",
                desc: "点击生成。审阅、微调、一键复制 —— 或导出 PDF/DOCX。从空白页到最终文案不到 30 秒。",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="relative flex flex-col items-center text-center rounded-2xl border border-border bg-white p-8 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-100 text-brand-700 text-lg font-bold mb-5">
                  {item.step}
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-500">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/*  Channels                                                        */}
      {/* ================================================================ */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              全渠道覆盖
            </h2>
            <p className="mt-4 text-lg text-slate-500 max-w-2xl mx-auto">
              从落地页到视频脚本 —— CopyCraft 为你使用的每个营销触点
              生成优化文案。
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CHANNELS.map((ch) => (
              <div
                key={ch.id}
                className="group flex flex-col items-center gap-3 rounded-xl border border-border bg-surface p-6 text-center transition-all hover:border-brand-200 hover:bg-brand-50/50 hover:shadow-sm"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-brand-100 text-brand-600 group-hover:bg-brand-200 transition-colors">
                  {CHANNEL_ICON_MAP[ch.icon] ?? (
                    <SparklesIcon className="h-6 w-6" />
                  )}
                </div>
                <span className="text-sm font-medium text-slate-700">
                  {ch.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/*  Sample Output                                                   */}
      {/* ================================================================ */}
      <section className="bg-surface-alt py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              看看它能生成什么
            </h2>
            <p className="mt-4 text-lg text-slate-500 max-w-3xl mx-auto text-balance">
              真实输出，不是占位文本。以下是 CopyCraft 为一个虚构的 SaaS 落地页生成的文案。
            </p>
          </div>

          <div className="mx-auto max-w-3xl">
            <div className="glass-card rounded-2xl overflow-hidden shadow-lg">
              {/* Card header */}
              <div className="flex items-center justify-between border-b border-border/50 px-6 py-4">
                <div className="flex items-center gap-3">
                  <span className="rounded-md bg-brand-100 px-2.5 py-0.5 text-xs font-semibold text-brand-700">
                    {SAMPLE_RESULT.channel}
                  </span>
                  <span className="rounded-md bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-500">
                    {SAMPLE_RESULT.tone}
                  </span>
                </div>
                <span className="text-xs text-slate-400">
                  生成于 {new Date(SAMPLE_RESULT.createdAt).toLocaleDateString()}
                </span>
              </div>

              {/* Card body */}
              <div className="relative px-6 py-8 sm:px-10 sm:py-10">
                {/* Blurred "generated" water-mark */}
                <div className="absolute right-6 top-6 select-none rounded-full border border-brand-200 bg-brand-50/80 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-500 backdrop-blur-sm">
                  AI 生成
                </div>

                <FormattedContent content={SAMPLE_RESULT.content} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/*  Pricing Preview                                                 */}
      {/* ================================================================ */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              与你一起成长的方案
            </h2>
            <p className="mt-4 text-lg text-slate-500 max-w-2xl mx-auto">
              免费开始。当你需要更强能力、更多席位或 API 访问时
              随时升级。
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {PLANS.map((plan) => {
              const isHighlighted = plan.highlighted;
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
                      ${plan.priceMonthly}
                    </span>
                    <span className="text-sm text-slate-400">/月</span>
                  </div>

                  <ul className="space-y-3 mb-8 flex-1">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm text-slate-600">
                        <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <Link
                    href="/www/pricing"
                    className={`block w-full rounded-xl px-6 py-3 text-center text-sm font-semibold transition-colors ${
                      isHighlighted
                        ? "bg-brand-600 text-white hover:bg-brand-700 shadow-md"
                        : "border border-slate-200 text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    {plan.cta}
                  </Link>
                </div>
              );
            })}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/www/pricing"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-700 transition-colors"
            >
              对比全部功能
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ================================================================ */}
      {/*  CTA Banner                                                      */}
      {/* ================================================================ */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-600 via-brand-700 to-accent-600 py-20 sm:py-28">
        {/* Decorative blobs */}
        <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-accent-400/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            准备好发布更好的文案了吗？
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-brand-100">
            加入 28,000+ 营销人、独立开发者和创始人
          </p>
          <p className="mx-auto mt-4 max-w-xl text-lg text-brand-100">
            用 CopyCraft 写出真正能转化的文案
          </p>
          <div className="mt-10">
            <Link
              href="/app/register"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-8 py-3.5 text-base font-semibold text-brand-700 shadow-lg hover:bg-brand-50 transition-colors"
            >
              免费开始
              <ArrowRightIcon className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
