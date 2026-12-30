import Link from "next/link";
import { getAllPrivacyPolicies } from "@/lib/privacy-policies";
import { getAllUserAgreements } from "@/lib/user-agreements";

export const metadata = {
  title: "站点地图 - 优雅草软件大全",
};

export default function SitemapPage() {
  const privacyPolicies = getAllPrivacyPolicies();
  const agreements = getAllUserAgreements();

  return (
    <div className="min-h-screen py-16">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-2xl font-bold text-white mb-8">站点地图</h1>

        <section className="mb-10">
          <h2 className="text-lg font-semibold text-accent mb-4">主要页面</h2>
          <nav className="space-y-3">
            <Link href="/" className="block text-tech-muted-light hover:text-accent transition-colors">
              首页
            </Link>
            <Link href="/products" className="block text-tech-muted-light hover:text-accent transition-colors">
              产品大全
            </Link>
            <Link
              href="/products/lito"
              className="block text-tech-muted-light hover:text-accent transition-colors"
            >
              优雅草 Lito（产品介绍）
            </Link>
            <Link
              href="/products/game-studio"
              className="block text-tech-muted-light hover:text-accent transition-colors"
            >
              优雅草游戏工作室（产品介绍）
            </Link>
            <Link
              href="/products/zipzip"
              className="block text-tech-muted-light hover:text-accent transition-colors"
            >
              优雅草 ZipZip（产品介绍）
            </Link>
            <Link
              href="/products/cleaner"
              className="block text-tech-muted-light hover:text-accent transition-colors"
            >
              优雅草清理器（产品介绍）
            </Link>
            <Link
              href="/products/music"
              className="block text-tech-muted-light hover:text-accent transition-colors"
            >
              优雅草AI音乐平台（产品介绍）
            </Link>
            <Link
              href="/products/digicard"
              className="block text-tech-muted-light hover:text-accent transition-colors"
            >
              优雅草递个名片（产品介绍）
            </Link>
            <Link
              href="/products/picture-viewer"
              className="block text-tech-muted-light hover:text-accent transition-colors"
            >
              优雅草看图软件（产品介绍）
            </Link>
            <Link href="/products/meigong" className="block text-tech-muted-light hover:text-accent transition-colors">
              优雅草AI美工平台（产品介绍）
            </Link>
            <Link href="/products/softbid" className="block text-tech-muted-light hover:text-accent transition-colors">
              软标网 SoftBid（产品介绍）
            </Link>
            <Link href="/products/renjidun" className="block text-tech-muted-light hover:text-accent transition-colors">
              优雅草人机盾（产品介绍）
            </Link>
            <Link href="/products/writing-hub" className="block text-tech-muted-light hover:text-accent transition-colors">
              优雅草·写作中枢（产品介绍）
            </Link>
            <Link href="/products/gongxin" className="block text-tech-muted-light hover:text-accent transition-colors">
              优雅草·公信查（产品介绍）
            </Link>
            <Link href="/products/net-reviver" className="block text-tech-muted-light hover:text-accent transition-colors">
              优雅草断网急救箱（产品介绍）
            </Link>
            <Link href="/products/process-manager" className="block text-tech-muted-light hover:text-accent transition-colors">
              优雅草进程管理器（产品介绍）
            </Link>
            <Link href="/products/yeditor" className="block text-tech-muted-light hover:text-accent transition-colors">
              yeditor 轻量 HTML 编辑器 SDK（产品介绍）
            </Link>
            <Link href="/products/md-editor" className="block text-tech-muted-light hover:text-accent transition-colors">
              优雅草 Markdown 编辑器 SDK（产品介绍）
            </Link>
            <Link href="/products/pushtool" className="block text-tech-muted-light hover:text-accent transition-colors">
              优雅草推流助手 PushTool（产品介绍）
            </Link>
            <Link href="/about" className="block text-tech-muted-light hover:text-accent transition-colors">
              关于我们
            </Link>
            <Link href="/privacy" className="block text-tech-muted-light hover:text-accent transition-colors">
              隐私政策中心
            </Link>
            <Link href="/terms" className="block text-tech-muted-light hover:text-accent transition-colors">
              注册协议中心
            </Link>
            <Link
              href="/products/softbid"
              className="block text-tech-muted-light hover:text-accent transition-colors"
            >
              软标网 SoftBid（官网独立页）
            </Link>
          </nav>
        </section>

        <section className="mb-10">
          <h2 className="text-lg font-semibold text-accent mb-4">各产品隐私政策</h2>
          <nav className="space-y-2">
            {privacyPolicies.map((p) => (
              <Link
                key={p.id}
                href={`/privacy/${p.id}`}
                className="block text-tech-muted-light hover:text-accent transition-colors text-sm"
              >
                {p.productName}
              </Link>
            ))}
          </nav>
        </section>

        <section className="mb-10">
          <h2 className="text-lg font-semibold text-accent mb-4">各产品注册 / 用户协议</h2>
          <nav className="space-y-2">
            {agreements.map((a) => (
              <Link
                key={a.id}
                href={`/terms/${a.id}`}
                className="block text-tech-muted-light hover:text-accent transition-colors text-sm"
              >
                {a.productName}
              </Link>
            ))}
          </nav>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-accent mb-4">关于我们 · 锚点</h2>
          <nav className="space-y-2 text-sm">
            {[
              { label: "公司概况", href: "/about#company" },
              { label: "2026 年最新情况", href: "/about#status-2026" },
              { label: "团队情况", href: "/about#team" },
              { label: "平台说明", href: "/about#platform" },
              { label: "安全与隐私", href: "/about#safety" },
              { label: "办公地址", href: "/about#address" },
              { label: "加入我们", href: "/about#join" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block text-tech-muted-light hover:text-accent transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </section>
      </div>
    </div>
  );
}
