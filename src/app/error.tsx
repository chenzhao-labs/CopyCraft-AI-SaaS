"use client";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-6">
      <div className="w-full max-w-md rounded-xl border border-red-200 bg-white p-6 text-center shadow-sm">
        <p className="text-sm font-semibold text-red-600">页面加载失败</p>
        <h1 className="mt-2 text-2xl font-bold text-slate-900">
          请稍后重试
        </h1>
        <p className="mt-3 text-sm leading-6 text-slate-500">
          {error.message || "当前页面遇到异常，重新加载后通常可以恢复。"}
        </p>
        <button
          type="button"
          onClick={reset}
          className="mt-6 rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-700"
        >
          重新加载
        </button>
      </div>
    </main>
  );
}
