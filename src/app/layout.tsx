import "./globals.css";
import type { Metadata } from "next";
import { Noto_Sans_SC } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const notoSans = Noto_Sans_SC({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-noto-sans",
});

export const metadata: Metadata = {
  title: "优雅草软件大全 - 优雅草科技官方C端软件聚合平台",
  description:
    "优雅草软件大全是优雅草科技官方推出的C端软件聚合平台，收录优雅草原创AI写作工具、AI音乐处理平台、创作者工具及效率软件。本站坚持纯净无广告、长期维护更新，所有软件均为官方发布版本，致力于构建高质量创作与生产力生态。",
  keywords:
    "优雅草软件大全,优雅草科技,优雅草官方下载,优雅草软件,AI写作工具,AI音乐处理平台,小说优化工具,AI音乐检测,创作者工具软件,无广告软件,纯净软件下载",
  openGraph: {
    title: "优雅草软件大全 - 优雅草科技官方C端软件聚合平台",
    description:
      "优雅草软件大全是优雅草科技官方推出的C端软件聚合平台，收录优雅草原创AI写作工具、AI音乐处理平台、创作者工具及效率软件。",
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
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
