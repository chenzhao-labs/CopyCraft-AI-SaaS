import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CopyCraft — AI 营销文案，秒级生成",
  description:
    "为独立开发者、小团队和内容运营者打造的高转化 AI 营销文案生成器。选择渠道、设定语气、描述产品，几秒内生成可直接发布的文案。",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN" className="h-full">
      <body className="min-h-full flex flex-col antialiased" suppressHydrationWarning>{children}</body>
    </html>
  );
}
