"use client";

import { useEffect, useMemo, useState } from "react";
import { FormattedContent } from "@/components/FormattedContent";

type GenerationItem = {
  id: string;
  product_name: string;
  introduction: string;
  target_user: string;
  selling_points: string[];
  channels: string[];
  output_payload: {
    mainTitle?: string;
    subtitle?: string;
    cta?: string;
    shortCopies?: string[];
    longCopy?: string;
  } | null;
  output_text: string | null;
  status: "success" | "failed";
  error_message: string | null;
  created_at: string;
};

function SearchIcon() {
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
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  );
}

function EmptyIcon() {
  return (
    <svg
      width="40"
      height="40"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" x2="8" y1="13" y2="13" />
      <line x1="16" x2="8" y1="17" y2="17" />
    </svg>
  );
}

function formatDate(date: string) {
  return new Date(date).toLocaleString("zh-CN", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function getTitle(item: GenerationItem) {
  return item.output_payload?.mainTitle || item.product_name;
}

function getPreview(item: GenerationItem) {
  if (item.status === "failed") {
    return item.error_message || "生成失败";
  }

  return (
    item.output_payload?.subtitle ||
    item.output_payload?.longCopy ||
    item.output_text ||
    item.introduction
  );
}

export default function HistoryPage() {
  const [items, setItems] = useState<GenerationItem[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    async function loadHistory() {
      setLoading(true);
      setError("");

      try {
        const response = await fetch("/api/generate", {
          method: "GET",
          cache: "no-store",
        });
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data?.error || "历史记录加载失败。");
        }

        if (!ignore) {
          setItems(data.items || []);
        }
      } catch (err) {
        if (!ignore) {
          setError(err instanceof Error ? err.message : "历史记录加载失败。");
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    loadHistory();

    return () => {
      ignore = true;
    };
  }, []);

  const filtered = useMemo(() => {
    const keyword = search.trim().toLowerCase();
    if (!keyword) return items;

    return items.filter((item) => {
      return [
        item.product_name,
        item.introduction,
        item.target_user,
        item.channels.join(" "),
        getTitle(item),
        getPreview(item),
      ]
        .join(" ")
        .toLowerCase()
        .includes(keyword);
    });
  }, [items, search]);

  const selected = useMemo(
    () => items.find((item) => item.id === selectedId) || null,
    [items, selectedId],
  );

  return (
    <div className="mx-auto max-w-6xl p-8">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">生成历史</h1>
          <p className="mt-1 text-sm text-slate-500">
            这里展示当前账号保存过的营销文案。
          </p>
        </div>

        <div className="relative w-full max-w-sm">
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
            <SearchIcon />
          </span>
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-10 pr-4 text-sm text-slate-900 outline-none transition-colors focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
            placeholder="搜索产品名、渠道或文案内容"
          />
        </div>
      </div>

      {loading && (
        <div className="rounded-xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
          正在加载历史记录...
        </div>
      )}

      {error && !loading && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-5 text-sm text-red-700">
          {error}
        </div>
      )}

      {!loading && !error && items.length === 0 && (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white p-16 text-center">
          <div className="mb-4 rounded-full bg-slate-50 p-5 text-slate-300">
            <EmptyIcon />
          </div>
          <h3 className="text-base font-semibold text-slate-800">
            还没有生成记录
          </h3>
          <p className="mt-2 max-w-md text-sm text-slate-500">
            去工作台生成第一条营销文案后，它会自动保存并显示在这里。
          </p>
        </div>
      )}

      {!loading && !error && items.length > 0 && filtered.length === 0 && (
        <div className="rounded-xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
          没有匹配的历史记录。
        </div>
      )}

      {!loading && !error && filtered.length > 0 && (
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="grid grid-cols-[1fr_auto_auto] gap-4 border-b border-slate-100 bg-slate-50 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
            <span>文案</span>
            <span className="hidden text-right sm:block">状态</span>
            <span className="text-right">时间</span>
          </div>

          <div className="divide-y divide-slate-100">
            {filtered.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                className="grid w-full grid-cols-[1fr_auto_auto] items-center gap-4 px-6 py-4 text-left transition-colors hover:bg-slate-50"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-slate-900">
                    {getTitle(item)}
                  </p>
                  <p className="mt-1 truncate text-xs text-slate-500">
                    {getPreview(item)}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {item.channels.map((channel) => (
                      <span
                        key={channel}
                        className="rounded-md bg-brand-50 px-2 py-0.5 text-xs font-medium text-brand-700"
                      >
                        {channel}
                      </span>
                    ))}
                  </div>
                </div>

                <span
                  className={`hidden rounded-full px-2.5 py-0.5 text-xs font-medium sm:inline-flex ${
                    item.status === "success"
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-red-50 text-red-700"
                  }`}
                >
                  {item.status === "success" ? "成功" : "失败"}
                </span>

                <span className="text-right text-xs text-slate-400">
                  {formatDate(item.created_at)}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {selected && (
        <div className="fixed inset-0 z-50 flex bg-slate-900/40">
          <button
            type="button"
            className="absolute inset-0 cursor-default"
            onClick={() => setSelectedId(null)}
            aria-label="关闭详情"
          />

          <aside className="relative ml-auto h-full w-full max-w-2xl overflow-y-auto bg-white shadow-2xl">
            <div className="sticky top-0 z-10 flex items-start justify-between border-b border-slate-100 bg-white px-6 py-4">
              <div>
                <h2 className="text-lg font-semibold text-slate-900">
                  {getTitle(selected)}
                </h2>
                <p className="mt-1 text-xs text-slate-400">
                  {formatDate(selected.created_at)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedId(null)}
                className="rounded-lg px-3 py-1.5 text-sm text-slate-500 hover:bg-slate-100"
              >
                关闭
              </button>
            </div>

            <div className="space-y-6 px-6 py-6">
              <section className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <h3 className="mb-3 text-sm font-semibold text-slate-800">
                  输入信息
                </h3>
                <dl className="space-y-2 text-sm">
                  <div>
                    <dt className="text-slate-400">产品名</dt>
                    <dd className="text-slate-700">{selected.product_name}</dd>
                  </div>
                  <div>
                    <dt className="text-slate-400">介绍</dt>
                    <dd className="text-slate-700">{selected.introduction}</dd>
                  </div>
                  <div>
                    <dt className="text-slate-400">目标用户</dt>
                    <dd className="text-slate-700">{selected.target_user}</dd>
                  </div>
                  <div>
                    <dt className="text-slate-400">卖点</dt>
                    <dd className="text-slate-700">
                      {selected.selling_points.join("；")}
                    </dd>
                  </div>
                </dl>
              </section>

              {selected.status === "failed" ? (
                <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                  {selected.error_message || "这次生成失败，没有输出内容。"}
                </div>
              ) : (
                <section className="space-y-5">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      主标题
                    </p>
                    <h3 className="mt-2 text-xl font-bold text-slate-900">
                      {selected.output_payload?.mainTitle}
                    </h3>
                  </div>

                  {selected.output_payload?.subtitle && (
                    <p className="text-sm leading-relaxed text-slate-600">
                      {selected.output_payload.subtitle}
                    </p>
                  )}

                  {selected.output_payload?.longCopy ? (
                    <FormattedContent content={selected.output_payload.longCopy} />
                  ) : selected.output_text ? (
                    <FormattedContent content={selected.output_text} />
                  ) : null}
                </section>
              )}
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
