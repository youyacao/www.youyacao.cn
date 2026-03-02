import Link from "next/link";

export const metadata = {
  title: "站点地图 - 优雅草软件大全",
};

export default function SitemapPage() {
  return (
    <div className="min-h-screen py-16">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-2xl font-bold text-white mb-8">站点地图</h1>
        <nav className="space-y-4">
          <Link href="/" className="block text-tech-muted-light hover:text-accent transition-colors">
            首页
          </Link>
          <Link href="/products" className="block text-tech-muted-light hover:text-accent transition-colors">
            产品大全
          </Link>
          <Link href="/about" className="block text-tech-muted-light hover:text-accent transition-colors">
            关于我们
          </Link>
          <Link href="/sitemap" className="block text-tech-muted-light hover:text-accent transition-colors">
            站点地图
          </Link>
        </nav>
      </div>
    </div>
  );
}
