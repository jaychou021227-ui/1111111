import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "个人网站 | Personal Portfolio",
  description: "一个支持中英文切换的个人展示网站模板。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
