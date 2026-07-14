"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { type ReactNode } from "react";
import { logoutAction } from "@/lib/auth/actions";

const BarChart3Icon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <line x1="12" y1="20" x2="12" y2="10" />
    <line x1="18" y1="20" x2="18" y2="4" />
    <line x1="6" y1="20" x2="6" y2="16" />
  </svg>
);

const ExternalLinkIcon = () => (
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
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
);

const TAB_LABELS: Record<string, string> = {
  users: "用户列表",
  generations: "生成记录",
  subscriptions: "订阅状态",
};

export default function AdminShell({
  adminEmail,
  adminName,
  children,
}: {
  adminEmail: string;
  adminName: string;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const tab = searchParams.get("tab") || "users";
  const title = pathname === "/admin" ? TAB_LABELS[tab] || "后台管理" : "后台管理";
  const displayName = adminName || adminEmail || "管理员";

  return (
    <div className="flex min-h-screen bg-slate-50">
      <aside className="fixed inset-y-0 left-0 z-30 flex w-64 flex-col bg-slate-900 text-slate-300">
        <div className="flex h-16 items-center gap-3 border-b border-slate-700/60 px-6">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-500 text-sm font-bold text-white">
            C
          </div>
          <span className="text-lg font-semibold tracking-tight text-white">
            CopyCraft <span className="text-brand-400">后台</span>
          </span>
        </div>

        <nav className="flex-1 space-y-1 px-3 py-6">
          <Link
            href="/admin"
            className="flex items-center gap-3 rounded-lg bg-brand-500/15 px-3 py-2.5 text-sm font-medium text-brand-300"
          >
            <BarChart3Icon />
            后台管理
          </Link>
        </nav>

        <div className="border-t border-slate-700/60 px-3 py-4">
          <form action={logoutAction} className="mb-2">
            <button
              type="submit"
              className="flex w-full items-center rounded-lg px-3 py-2 text-sm text-slate-500 transition-colors hover:bg-slate-800 hover:text-slate-300"
            >
              退出登录
            </button>
          </form>
          <Link
            href="/app/generate"
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-500 transition-colors hover:bg-slate-800 hover:text-slate-300"
          >
            <ExternalLinkIcon />
            返回工作台
          </Link>
        </div>
      </aside>

      <div className="ml-64 flex min-h-screen flex-1 flex-col">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-slate-200 bg-white px-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Admin
            </p>
            <h1 className="text-lg font-semibold text-slate-900">{title}</h1>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-500 text-xs font-semibold uppercase text-white">
              {displayName.charAt(0)}
            </div>
            <div className="text-right">
              <p className="text-sm font-medium text-slate-700">{displayName}</p>
              <p className="text-xs text-slate-400">role: admin</p>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-auto bg-slate-50 p-8">{children}</main>
      </div>
    </div>
  );
}
