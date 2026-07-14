import Link from "next/link";

const NAV_LINKS = [
  { href: "/www", label: "首页" },
  { href: "/www/pricing", label: "定价" },
  { href: "/www/faq", label: "常见问题" },
];

const FOOTER_COLUMNS = [
  {
    title: "产品",
    links: [
      { href: "/www", label: "首页" },
      { href: "/www/pricing", label: "定价" },
      { href: "/www/faq", label: "常见问题" },
      { href: "#", label: "更新日志" },
    ],
  },
  {
    title: "资源",
    links: [
      { href: "#", label: "博客" },
      { href: "#", label: "帮助中心" },
      { href: "#", label: "API 文档" },
      { href: "#", label: "社区" },
    ],
  },
  {
    title: "公司",
    links: [
      { href: "#", label: "关于" },
      { href: "#", label: "招聘" },
      { href: "#", label: "联系我们" },
      { href: "#", label: "合作伙伴" },
    ],
  },
  {
    title: "法律",
    links: [
      { href: "#", label: "隐私政策" },
      { href: "#", label: "服务条款" },
      { href: "#", label: "Cookie 政策" },
      { href: "#", label: "GDPR" },
    ],
  },
];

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

export default function WWWLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {/* Header */}
      <header className="sticky top-0 z-50 glass-card border-b border-border/50">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link
            href="/www"
            className="flex items-center gap-2 text-brand-600 hover:text-brand-700 transition-colors shrink-0"
          >
            <SparklesIcon className="h-6 w-6" />
            <span className="text-xl font-bold tracking-tight">CopyCraft</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-slate-600 hover:text-brand-600 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/app/login"
              className="text-sm font-medium text-slate-600 hover:text-brand-600 transition-colors px-3 py-2"
            >
              登录
            </Link>
            <Link
              href="/app/register"
              className="inline-flex items-center gap-1.5 rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700 transition-colors shadow-sm"
            >
              免费开始
              <svg
                width="16"
                height="16"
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
            </Link>
          </div>

          {/* Mobile CTA (compact) */}
          <Link
            href="/app/register"
            className="md:hidden rounded-lg bg-brand-600 px-3 py-1.5 text-sm font-semibold text-white hover:bg-brand-700 transition-colors"
          >
            开始使用
          </Link>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="border-t border-border bg-surface">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title}>
                <h3 className="mb-4 text-sm font-semibold text-slate-900">
                  {col.title}
                </h3>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-slate-500 hover:text-brand-600 transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bottom bar */}
          <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
            <Link
              href="/www"
              className="flex items-center gap-2 text-brand-600"
            >
              <SparklesIcon className="h-5 w-5" />
              <span className="text-sm font-semibold">CopyCraft</span>
            </Link>
            <p className="text-sm text-slate-400">
              &copy; {new Date().getFullYear()} CopyCraft. 保留所有权利。
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
