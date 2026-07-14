"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { logoutAction } from "@/lib/auth/actions";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";

// ---------------------------------------------------------------------------
// Inline SVG Icons (24x24, stroke-based, currentColor)
// ---------------------------------------------------------------------------

function PenSquareIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M17 3a2.85 2.85 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />
      <path d="m15 5 4 4" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}

function CreditCardIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="20" height="14" x="2" y="5" rx="2" />
      <line x1="2" x2="22" y1="10" y2="10" />
    </svg>
  );
}

function SettingsIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

const NAV_ITEMS = [
  { href: "/app/generate", label: "工作台", icon: PenSquareIcon },
  { href: "/app/history", label: "历史记录", icon: ClockIcon },
  { href: "/app/billing", label: "套餐与计费", icon: CreditCardIcon },
  { href: "/app/settings", label: "设置", icon: SettingsIcon },
];

const PAGE_TITLES: Record<string, string> = {
  "/app/generate": "工作台",
  "/app/history": "历史记录",
  "/app/billing": "套餐与计费",
  "/app/login": "登录",
  "/app/register": "创建账号",
};

// ---------------------------------------------------------------------------
// Layout
// ---------------------------------------------------------------------------

type SidebarProfile = {
  name: string;
  email: string;
};

export default function AppLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [profile, setProfile] = useState<SidebarProfile>({
    name: "用户",
    email: "",
  });

  useEffect(() => {
    let ignore = false;

    async function loadProfile() {
      const supabase = createSupabaseBrowserClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) return;

      const { data } = await supabase
        .from("profiles")
        .select("name,email")
        .eq("id", user.id)
        .maybeSingle();

      if (ignore) return;

      setProfile({
        name: data?.name || user.user_metadata?.full_name || user.email || "用户",
        email: data?.email || user.email || "",
      });
    }

    if (!pathname.startsWith("/app/login") && !pathname.startsWith("/app/register")) {
      loadProfile();
    }

    return () => {
      ignore = true;
    };
  }, [pathname]);

  // Auth pages render full-screen without the workspace shell
  const isAuthPage =
    pathname.startsWith("/app/login") || pathname.startsWith("/app/register");

  if (isAuthPage) {
    return <>{children}</>;
  }

  const pageTitle = PAGE_TITLES[pathname] ?? "CopyCraft";

  return (
    <div className="flex h-screen overflow-hidden">
      {/* ---- Sidebar ---- */}
      <aside className="w-64 shrink-0 bg-slate-900 text-white flex flex-col">
        {/* Logo */}
        <div className="px-6 pt-6 pb-4">
          <Link href="/app/generate" className="inline-block">
            <span className="text-xl font-bold tracking-tight gradient-text">
              CopyCraft
            </span>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 space-y-1">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-brand-500/15 text-brand-300"
                    : "text-slate-400 hover:text-white hover:bg-slate-800/60"
                }`}
              >
                <item.icon />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* User */}
        <div className="border-t border-slate-800 p-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-brand-500 flex items-center justify-center text-sm font-semibold text-white shrink-0">
              {(profile.name || profile.email || "U").charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-medium text-white truncate">{profile.name}</p>
              <p className="hidden">
                陈丽
              </p>
              <p className="text-xs text-slate-400 truncate">
                {profile.email}
              </p>
            </div>
          </div>
          <form action={logoutAction} className="mt-3">
            <button
              type="submit"
              className="w-full rounded-lg border border-slate-700 px-3 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-slate-800 hover:text-white"
            >
              退出登录
            </button>
          </form>
        </div>
      </aside>

      {/* ---- Main Content ---- */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="h-16 shrink-0 border-b border-border bg-white flex items-center justify-between px-8">
          <h1 className="text-lg font-semibold text-slate-900">
            {pageTitle}
          </h1>
          <Link
            href="/app/billing"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-brand-600 text-white text-sm font-medium hover:bg-brand-700 transition-colors"
          >
            升级专业版
          </Link>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-auto bg-surface">{children}</main>
      </div>
    </div>
  );
}
