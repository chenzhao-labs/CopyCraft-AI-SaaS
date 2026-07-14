export default function AppLoading() {
  return (
    <div className="flex min-h-[480px] items-center justify-center p-8">
      <div className="rounded-xl border border-slate-200 bg-white px-6 py-5 text-center shadow-sm">
        <div className="mx-auto mb-4 h-9 w-9 animate-spin rounded-full border-4 border-brand-100 border-t-brand-600" />
        <p className="text-sm font-medium text-slate-700">工作台加载中...</p>
      </div>
    </div>
  );
}
