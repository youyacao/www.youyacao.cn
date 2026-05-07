import "./globals.css";
import type { Metadata } from "next";
import { Noto_Sans_SC } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import La51Analytics from "@/components/La51Analytics";

/** 全站读 SQLite / 动态页，避免构建期或 CDN 把带数据的 HTML 当成静态页缓存 */
export const dynamic = "force-dynamic";

const notoSans = Noto_Sans_SC({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-noto-sans",
});

export const metadata: Metadata = {
  title: "优雅草软件大全 - 优雅草科技官方C端软件聚合平台",
  icons: {
    icon: "/icon.svg",
  },
  description:
    "优雅草软件大全是优雅草科技官方C端软件聚合平台，收录自研原创软件产品，涵盖AI创作工具、效率工具、创作者工具等。优雅草科技已在2025年解决基本债务问题，2026年起持续上升，研发投入与产品发布将更积极。本站坚持纯净无广告、长期维护，绝不接第三方广告，致力于构建高质量创作与生产力生态。",
  keywords:
    "优雅草软件大全,优雅草科技,优雅草官方下载,优雅草软件,AI写作工具,AI音乐处理平台,小说优化工具,AI音乐检测,创作者工具软件,无广告软件,纯净软件下载",
  openGraph: {
    title: "优雅草软件大全 - 优雅草科技官方C端软件聚合平台",
    description:
      "优雅草软件大全是优雅草科技官方C端软件聚合平台，收录自研原创软件产品，涵盖AI创作、效率、创作者工具等。坚持纯净无广告、绝不接第三方广告，致力于构建高质量创作与生产力生态。",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className={notoSans.variable}>
      <body className="font-sans min-h-screen flex flex-col bg-tech-black text-gray-100">
        <La51Analytics />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
