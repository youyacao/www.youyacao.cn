import Link from "next/link";
import type { Product } from "@/lib/catalog";
import { getAllCategories, getFeaturedProducts } from "@/lib/catalog";
import MeigongShowcase from "@/components/MeigongShowcase";
import { MEIGONG_URL } from "@/lib/site-constants";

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

  if (productCardOpensInNewTab(href) || /^https?:\/\//i.test(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {inner}
    </Link>
  );
}

export default function HomePage() {
  const featuredProducts = getFeaturedProducts();
  const categories = getAllCategories();

  return (
    <div>
      <MeigongShowcase />

      <section className="relative bg-tech-black overflow-hidden border-b border-tech-border">
        <div className="absolute inset-0 bg-gradient-to-b from-accent/5 to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 text-white">
              优雅草软件大全
            </h1>
            <p className="text-xl text-tech-muted-light mb-8 leading-relaxed">
              优雅草科技官方 C 端软件聚合平台。本站收录自研原创软件，涵盖电商 AI
              美工、行业情报、效率工具与人机验证等。2026
              年起研发与产品发布持续加速；最新主推{" "}
              <a
                href={MEIGONG_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-violet-300 hover:underline"
              >
                优雅草 AI 美工平台
              </a>
              。更多动态可关注抖音号「卓伊凡」。
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href={MEIGONG_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary bg-violet-400 hover:bg-violet-300 text-tech-black"
              >
                进入 AI 美工平台
              </a>
              <Link href="/products" className="btn-outline">
                浏览全部产品
              </Link>
              <Link href="/about" className="btn-outline">
                关于我们
              </Link>
            </div>
          </div>
        </div>
      </section>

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

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <h2 className="section-title">精选推荐</h2>
            <Link href="/products" className="text-accent hover:text-accent-hover font-medium">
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

      <section className="py-20 bg-tech-darker border-y border-tech-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title text-center mb-4">全面成熟 解决方案</h2>
          <p className="text-center text-tech-muted-light mb-16 max-w-2xl mx-auto">
            覆盖行业情报、AI 创作、效率办公、创作者工具等多方向
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((cat) => (
              <div
                key={cat.id}
                className="bg-tech-card rounded-2xl p-6 border border-tech-border card-hover"
              >
                <h3 className="text-lg font-semibold text-white mb-2">{cat.name}</h3>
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

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title text-center mb-8">为什么选择我们</h2>
          <div className="max-w-3xl mx-auto mb-16 text-tech-muted-light leading-relaxed space-y-4">
            <p>
              我们目标是把服务做得更好、产品做得更精致。大部分需要联网的产品采用付费模式，以支撑持续服务。
              如果您不愿付费，可以不选用，我们尊重您的选择。
            </p>
            <p>
              <span className="text-accent font-medium">核心坚持：绝不接第三方广告。</span>{" "}
              优雅草科技旗下产品不会用弹窗、横幅或推荐位广告骚扰用户。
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
                <div className="text-3xl md:text-4xl font-bold text-accent mb-2">{item.num}</div>
                <div className="text-tech-muted-light">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-tech-card border-t border-tech-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xl md:text-2xl text-gray-200 font-medium leading-relaxed">
            优雅草科技始终坚持「代码为生计，文乐养灵魂」的理念，构建属于创作者与技术爱好者的优质软件生态。
          </p>
        </div>
      </section>
    </div>
  );
}
