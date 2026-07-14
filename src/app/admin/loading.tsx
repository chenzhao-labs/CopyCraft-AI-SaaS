export default function AdminLoading() {
  return (
    <div className="space-y-6">
      <div>
        <div className="h-7 w-32 rounded bg-slate-200" />
        <div className="mt-2 h-4 w-80 rounded bg-slate-100" />
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[0, 1, 2].map((item) => (
          <div
            key={item}
            className="h-24 animate-pulse rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className="h-4 w-20 rounded bg-slate-100" />
            <div className="mt-3 h-8 w-12 rounded bg-slate-200" />
          </div>
        ))}
      </div>
      <div className="h-80 animate-pulse rounded-xl border border-slate-200 bg-white shadow-sm" />
    </div>
  );
}
