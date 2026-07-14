"use client";

export default function AdminError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-[480px] items-center justify-center">
      <div className="w-full max-w-lg rounded-xl border border-red-200 bg-white p-6 text-center shadow-sm">
        <p className="text-sm font-semibold text-red-600">后台数据加载失败</p>
        <h2 className="mt-2 text-xl font-bold text-slate-900">
          请检查 Supabase 配置
        </h2>
        <p className="mt-3 text-sm leading-6 text-slate-500">
          {error.message ||
            "后台需要 SUPABASE_SERVICE_ROLE_KEY 才能读取真实用户、生成记录和订阅数据。"}
        </p>
        <button
          type="button"
          onClick={reset}
          className="mt-6 rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-700"
        >
          重新加载
        </button>
      </div>
    </div>
  );
}
