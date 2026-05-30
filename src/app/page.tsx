import Link from "next/link";
import type { Product } from "@/lib/catalog";
import { getAllCategories, getFeaturedProducts } from "@/lib/catalog";
import GongxinCheckPromo from "@/components/GongxinCheckPromo";
import ProcessManagerPromo from "@/components/ProcessManagerPromo";
import {
  GONGXIN_CHECK_URL_H5,
  GONGXIN_CHECK_URL_PC,
  YOUYACAO_PROCESS_MANAGER_DOWNLOAD_URL,
  YOUYACAO_VIEWER_DOWNLOAD_URL,
} from "@/lib/site-constants";

const GONGXIN_PRODUCT_ID = "yacyer-gongxin-check";

export const dynamic = "force-dynamic";

function productCardOpensInNewTab(href: string): boolean {
  return (
    /^https?:\/\//i.test(href) &&
    (/lanzouq\.com/i.test(href) ||
      /\.(zip|exe|msi)(\?|$)/i.test(href) ||
      /download\.youyacao\.com/i.test(href))
  );
}

function FeaturedProductCard({ product }: { product: Product }) {
  const href = product.link || "#";
  const className =
    "group block bg-tech-card rounded-2xl p-8 border border-tech-border card-hover";
  const inner = (
    <>
      <div className="flex items-start gap-6">
        <div className="w-16 h-16 rounded-xl bg-accent/20 border border-accent/30 flex items-center justify-center text-accent text-2xl font-bold shrink-0">
          {(product.name || "产").charAt(0)}
        </div>
        <div className="flex-1">
          <h3 className="text-xl font-semibold text-white group-hover:text-accent transition-colors mb-2">
            {product.name}
          </h3>
          <p className="text-tech-muted-light mb-4">{product.description}</p>
          <div className="flex flex-wrap gap-2">
            {(Array.isArray(product.tags) ? product.tags : [])
              .slice(0, 4)
              .map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-0.5 text-xs rounded-full bg-accent-dim text-accent border border-accent/20"
                >
                  {tag}
                </span>
              ))}
          </div>
        </div>
      </div>
    </>
  );

  if (product.id === GONGXIN_PRODUCT_ID) {
    return (
      <div className="bg-tech-card rounded-2xl p-8 border border-accent/40 card-hover ring-1 ring-accent/20">
        {inner}
        <p className="text-tech-muted text-xs mt-4 leading-relaxed border-t border-tech-border pt-4">
          公测期暂未收费；后续若成本持续走高可能收取少量费用，正式收费前将提前公告。请根据使用场景选择入口：电脑大屏用 PC，外出随手查用手机。
        </p>
        <div className="mt-4 flex flex-col sm:flex-row flex-wrap gap-3">
          <a
            href={GONGXIN_CHECK_URL_PC}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-flex items-center justify-center text-center"
          >
            打开 PC 网页端（gxcpc.youyacao.com）
          </a>
          <a
            href={GONGXIN_CHECK_URL_H5}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline inline-flex items-center justify-center text-center border-accent/50 text-accent"
          >
            打开手机 H5（gxch5.youyacao.com）
          </a>
        </div>
      </div>
    );
  }

  if (productCardOpensInNewTab(href)) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {inner}
      </a>
    );
  }
  if (/^https?:\/\//i.test(href)) {
    return (
      <a href={href} rel="noopener noreferrer" className={className}>
        {inner}
      </a>
    );
  }
  return <Link href={href} className={className}>{inner}</Link>;
}

export default function HomePage() {
  const featuredProducts = getFeaturedProducts();
  const categories = getAllCategories();

  return (
    <div>
      <ProcessManagerPromo variant="banner" />
      <GongxinCheckPromo variant="banner" />

      {/* 看图软件 · 显眼推荐条 */}
      <section className="relative border-b border-tech-border bg-gradient-to-r from-tech-card/90 via-tech-black to-tech-black overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_120%_at_20%_-20%,rgba(34,211,238,0.08),transparent)] pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 md:py-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-tech-muted-light mb-1">
              桌面工具 · 免费看图
            </p>
            <h2 className="text-xl md:text-2xl font-bold text-white">
              优雅草免费看图软件 <span className="text-tech-muted-light font-normal text-base">v1.0.0</span>
            </h2>
            <p className="text-tech-muted-light text-sm mt-1 max-w-2xl">
              Windows 本地看图，无广告、无捆绑；多格式浏览与文件夹翻页，NSIS 安装。点击即可前往官方下载页。
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href={YOUYACAO_VIEWER_DOWNLOAD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex items-center justify-center"
            >
              立即下载
            </a>
            <Link href="/products" className="btn-outline inline-flex items-center justify-center">
              在产品大全中查看
            </Link>
          </div>
        </div>
      </section>

      {/* Hero Section */}
      <section className="relative bg-tech-black overflow-hidden border-b border-tech-border">
        <div className="absolute inset-0 bg-gradient-to-b from-accent/5 to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 text-white">
              优雅草软件大全
            </h1>
            <p className="text-xl text-tech-muted-light mb-8 leading-relaxed">
              优雅草科技官方C端软件聚合平台。本站收录优雅草科技自研原创软件产品，
              涵盖AI创作工具、效率工具、创作者工具等多个方向。优雅草科技已在2025年一整年解决基本债务问题，
              2026年起持续上升；未来在软件开发领域的投入与产品发布将更加积极、更加迅速。优雅草科技IP以卓伊凡发布，
              更多动态可关注抖音号「卓伊凡」。团队业绩突飞猛涨，研发投入将逐渐增多，我们稳扎稳打、边盈利边发展，
              健康可持续发展，未来将涉及更多领域。优雅草科技研发人员均为可沉下心来安心搞研发的人。
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href={YOUYACAO_PROCESS_MANAGER_DOWNLOAD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                进程管理器 · 免费下载
              </a>
              <Link href="/products" className="btn-outline">
                浏览全部产品
              </Link>
              <a
                href={GONGXIN_CHECK_URL_PC}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline border-accent/50 text-accent hover:bg-accent/10"
              >
                公信查 · PC 网页
              </a>
              <a
                href={GONGXIN_CHECK_URL_H5}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline border-accent/50 text-accent hover:bg-accent/10"
              >
                公信查 · 手机 H5
              </a>
              <a
                href={YOUYACAO_VIEWER_DOWNLOAD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                免费看图软件下载
              </a>
              <Link href="/about" className="btn-outline">
                了解更多
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-tech-darker border-b border-tech-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title text-center mb-12">我们的坚持</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { title: "纯净无广告", desc: "无干扰的使用体验" },
              { title: "长期维护更新", desc: "持续迭代优化" },
              { title: "拒绝低质拼凑", desc: "原创品质保证" },
              { title: "官方授权发布", desc: "安全可靠下载" },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-tech-card p-6 rounded-xl border border-tech-border text-center card-hover"
              >
                <h3 className="font-semibold text-accent mb-2">{item.title}</h3>
                <p className="text-tech-muted-light text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <h2 className="section-title">精选推荐</h2>
            <Link
              href="/products"
              className="text-accent hover:text-accent-hover font-medium"
            >
              查看全部 →
            </Link>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {featuredProducts.map((product) => (
              <FeaturedProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Categories - 全面成熟解决方案 */}
      <section className="py-20 bg-tech-darker border-y border-tech-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title text-center mb-4">全面成熟 解决方案</h2>
          <p className="text-center text-tech-muted-light mb-16 max-w-2xl mx-auto">
            覆盖AI创作、效率办公、娱乐互动等多方向，为创作者与技术爱好者提供一站式软件生态
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((cat) => (
              <div
                key={cat.id}
                className="bg-tech-card rounded-2xl p-6 border border-tech-border card-hover"
              >
                <h3 className="text-lg font-semibold text-white mb-2">
                  {cat.name}
                </h3>
                <p className="text-tech-muted-light text-sm mb-4">{cat.description}</p>
                <div className="flex flex-wrap gap-2">
                  {cat.children.map((child) => (
                    <span
                      key={child.id}
                      className="px-2 py-1 text-xs rounded bg-accent-dim text-accent border border-accent/20"
                    >
                      {child.name}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/products" className="btn-primary">
              了解更多相关内容
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title text-center mb-8">为什么选择我们</h2>
          <div className="max-w-3xl mx-auto mb-16 text-tech-muted-light leading-relaxed space-y-4">
            <p>
              我们虽然刚开始做C端产品，但目标是把服务做得更好、把产品做得更精致。正因如此，
              我们大部分需要联网的产品都是付费的——付费才能支撑更持续、更到位的服务。
              如果您不愿付费，完全可以不选用我们的产品，我们尊重您的选择。
            </p>
            <p>
              <span className="text-accent font-medium">我们有一个核心坚持：绝不接广告。</span>{" "}
              优雅草科技旗下的产品绝不会出现第三方产品广告的骚扰。我们不会为了流量变现而在软件里塞满弹窗、
              横幅或推荐位广告。您付费购买的是干净、专注的使用体验，而不是「免费使用+广告轰炸」的模式。
              我们相信，用付费支撑研发与服务，比用广告打扰用户更符合长期主义，也更符合我们对「靠谱」的自我要求。
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { num: "原创", label: "自研产品" },
              { num: "长期", label: "持续维护" },
              { num: "纯净", label: "无广告体验" },
              { num: "商业支持", label: "有保障" },
            ].map((item) => (
              <div key={item.label}>
                <div className="text-3xl md:text-4xl font-bold text-accent mb-2">
                  {item.num}
                </div>
                <div className="text-tech-muted-light">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Slogan */}
      <section className="py-16 bg-tech-card border-t border-tech-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xl md:text-2xl text-gray-200 font-medium leading-relaxed">
            优雅草科技始终坚持「代码为生计，文乐养灵魂」的理念，
            构建属于创作者与技术爱好者的优质软件生态。
          </p>
        </div>
      </section>
    </div>
  );
}
