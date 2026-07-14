"use client";

import { useState } from "react";
import { FormattedContent } from "@/components/FormattedContent";

const CHANNELS = [
  { id: "website", label: "官网" },
  { id: "social", label: "社交媒体" },
  { id: "email", label: "邮件营销" },
  { id: "ad", label: "广告投放" },
  { id: "xiaohongshu", label: "小红书" },
  { id: "douyin", label: "抖音" },
];

type GenerateOutput = {
  mainTitle: string;
  subtitle: string;
  cta: string;
  shortCopies: string[];
  longCopy: string;
};

type GenerateResponse = {
  id: string;
  createdAt: string;
  output: GenerateOutput;
};

function SparklesIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
    </svg>
  );
}

function CopyIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
    </svg>
  );
}

function toClipboardText(output: GenerateOutput) {
  return [
    `# ${output.mainTitle}`,
    "",
    output.subtitle,
    "",
    `CTA: ${output.cta}`,
    "",
    "## 短文案",
    ...output.shortCopies.map((copy, index) => `${index + 1}. ${copy}`),
    "",
    "## 长文案",
    output.longCopy,
  ].join("\n");
}

export default function GeneratePage() {
  const [productName, setProductName] = useState("");
  const [introduction, setIntroduction] = useState("");
  const [targetUser, setTargetUser] = useState("");
  const [sellingPointsText, setSellingPointsText] = useState("");
  const [selectedChannels, setSelectedChannels] = useState<string[]>([]);
  const [result, setResult] = useState<GenerateResponse | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const sellingPoints = sellingPointsText
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);

  const canGenerate =
    productName.trim() &&
    introduction.trim() &&
    targetUser.trim() &&
    sellingPoints.length > 0 &&
    selectedChannels.length > 0 &&
    !isGenerating;

  function toggleChannel(id: string) {
    setSelectedChannels((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  }

  async function handleGenerate() {
    if (!canGenerate) return;

    setIsGenerating(true);
    setError("");
    setCopied(false);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          productName,
          introduction,
          targetUser,
          sellingPoints,
          channels: selectedChannels.map(
            (id) => CHANNELS.find((channel) => channel.id === id)?.label || id,
          ),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.error || "生成失败，请稍后重试。");
      }

      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "生成失败，请稍后重试。");
    } finally {
      setIsGenerating(false);
    }
  }

  async function handleCopy() {
    if (!result) return;

    await navigator.clipboard.writeText(toClipboardText(result.output));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="grid min-h-full grid-cols-1 lg:grid-cols-[420px_1fr]">
      <section className="border-b border-border bg-white p-6 lg:border-b-0 lg:border-r">
        <div className="space-y-6">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">生成营销文案</h2>
            <p className="mt-1 text-sm text-slate-500">
              填写产品信息，后端会调用模型生成结果并保存到数据库。
            </p>
          </div>

          <div className="space-y-4">
            <label className="block">
              <span className="mb-1.5 block text-sm font-medium text-slate-700">
                产品名
              </span>
              <input
                value={productName}
                onChange={(event) => setProductName(event.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-900 outline-none transition-colors focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
                placeholder="例如：智联任务 Pro"
              />
            </label>

            <label className="block">
              <span className="mb-1.5 block text-sm font-medium text-slate-700">
                产品介绍
              </span>
              <textarea
                value={introduction}
                onChange={(event) => setIntroduction(event.target.value)}
                rows={4}
                className="w-full resize-none rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-900 outline-none transition-colors focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
                placeholder="用几句话说明产品解决什么问题。"
              />
            </label>

            <label className="block">
              <span className="mb-1.5 block text-sm font-medium text-slate-700">
                目标用户
              </span>
              <input
                value={targetUser}
                onChange={(event) => setTargetUser(event.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-900 outline-none transition-colors focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
                placeholder="例如：独立开发者、小团队、内容运营"
              />
            </label>

            <label className="block">
              <span className="mb-1.5 block text-sm font-medium text-slate-700">
                核心卖点
              </span>
              <textarea
                value={sellingPointsText}
                onChange={(event) => setSellingPointsText(event.target.value)}
                rows={4}
                className="w-full resize-none rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-900 outline-none transition-colors focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
                placeholder={"每行一个卖点，例如：\n自动排优先级\n支持团队协作\n5 分钟上手"}
              />
            </label>

            <fieldset>
              <legend className="mb-2 text-sm font-medium text-slate-700">
                投放渠道
              </legend>
              <div className="flex flex-wrap gap-2">
                {CHANNELS.map((channel) => {
                  const active = selectedChannels.includes(channel.id);
                  return (
                    <button
                      key={channel.id}
                      type="button"
                      onClick={() => toggleChannel(channel.id)}
                      className={`rounded-lg border px-3.5 py-2 text-sm font-medium transition-all ${
                        active
                          ? "border-brand-500 bg-brand-50 text-brand-700"
                          : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      {channel.label}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          </div>

          {error && (
            <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          )}

          <button
            type="button"
            onClick={handleGenerate}
            disabled={!canGenerate}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-brand-600 px-4 py-3 text-sm font-semibold text-white transition-all hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <SparklesIcon />
            {isGenerating ? "生成中..." : "生成文案"}
          </button>
        </div>
      </section>

      <section className="bg-surface p-6">
        {!result && !isGenerating && (
          <div className="flex min-h-[480px] flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center">
            <div className="mb-4 rounded-full bg-brand-50 p-4 text-brand-600">
              <SparklesIcon />
            </div>
            <h3 className="text-base font-semibold text-slate-800">
              生成结果会显示在这里
            </h3>
            <p className="mt-2 max-w-md text-sm text-slate-500">
              点击“生成文案”后，系统会把输入发送给后端，调用模型，并把输入和输出保存到数据库。
            </p>
          </div>
        )}

        {isGenerating && (
          <div className="flex min-h-[480px] flex-col items-center justify-center rounded-xl border border-slate-200 bg-white p-10 text-center">
            <div className="mb-4 h-10 w-10 animate-spin rounded-full border-4 border-brand-100 border-t-brand-600" />
            <h3 className="text-base font-semibold text-slate-800">
              正在生成文案
            </h3>
            <p className="mt-2 text-sm text-slate-500">
              模型正在分析产品信息和投放渠道，请稍等。
            </p>
          </div>
        )}

        {result && !isGenerating && (
          <div className="mx-auto max-w-4xl space-y-6">
            <div className="rounded-xl border border-border bg-white shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                    生成结果
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    已保存到历史记录
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50"
                >
                  <CopyIcon />
                  {copied ? "已复制" : "复制全部"}
                </button>
              </div>

              <div className="space-y-6 px-6 py-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    主标题
                  </p>
                  <h2 className="mt-2 text-2xl font-bold text-slate-900">
                    {result.output.mainTitle}
                  </h2>
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    副标题
                  </p>
                  <p className="mt-2 text-base leading-relaxed text-slate-600">
                    {result.output.subtitle}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    CTA
                  </p>
                  <span className="mt-2 inline-flex rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white">
                    {result.output.cta}
                  </span>
                </div>

                {result.output.shortCopies.length > 0 && (
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      短文案
                    </p>
                    <div className="mt-3 grid gap-3">
                      {result.output.shortCopies.map((copy, index) => (
                        <div
                          key={index}
                          className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm leading-relaxed text-slate-700"
                        >
                          {copy}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
                    长文案
                  </p>
                  <FormattedContent content={result.output.longCopy} />
                </div>
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
