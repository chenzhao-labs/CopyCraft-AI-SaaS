"use client";

export default function AppError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto flex min-h-[480px] max-w-lg items-center justify-center p-8">
      <div className="rounded-xl border border-red-200 bg-white p-6 text-center shadow-sm">
        <p className="text-sm font-semibold text-red-600">工作台加载失败</p>
        <p className="mt-3 text-sm leading-6 text-slate-500">
          {error.message || "请检查登录状态和环境变量配置。"}
        </p>
        <button
          type="button"
          onClick={reset}
          className="mt-6 rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-700"
        >
          重试
        </button>
      </div>
    </div>
  );
}
