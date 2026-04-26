import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "包学磊 | 作品集",
  description: "包学磊的个人作品集网站，记录我做过的网页作品、兴趣和联系方式。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
