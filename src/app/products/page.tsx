import Link from "next/link";
import {
  PLATFORM_OPTIONS,
  getAllCategories,
  getAllProducts,
  sortProductsForDisplay,
} from "@/lib/catalog";
import GongxinCheckPromo from "@/components/GongxinCheckPromo";
import ProcessManagerPromo from "@/components/ProcessManagerPromo";
import {
  GONGXIN_CHECK_URL_H5,
  GONGXIN_CHECK_URL_PC,
} from "@/lib/site-constants";

const GONGXIN_PRODUCT_ID = "yacyer-gongxin-check";
const PROCESS_MANAGER_PRODUCT_ID = "youyacao-process-manager";

export const metadata = {
  title: "产品大全 - 优雅草软件大全",
  description:
    "浏览优雅草科技全部软件产品，包括AI写作工具、AI音乐处理平台、创作者工具等。",
};

export const dynamic = "force-dynamic";

export default function ProductsPage() {
  const products = sortProductsForDisplay(getAllProducts());
  const platforms = [...PLATFORM_OPTIONS];

  return (
    <div className="min-h-screen">
      <ProcessManagerPromo variant="banner" />
      <GongxinCheckPromo variant="banner" />

      {/* Header */}
      <div className="border-b border-tech-border bg-tech-darker py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-4 text-white">产品大全</h1>
          <p className="text-tech-muted-light max-w-2xl">
            优雅草科技自研软件一览，涵盖 AI 创作、创作者工具、效率工具；<strong className="text-accent">最新发布 · 优雅草进程管理器</strong>
            见列表首条与上方下载入口，<strong className="text-accent">优雅草·公信查</strong>见上方双端入口。
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Categories sidebar / filter - simplified for now */}
        <div className="mb-12">
          <h2 className="text-lg font-semibold text-white mb-4">
            产品分类
          </h2>
          <div className="flex flex-wrap gap-2">
            {getAllCategories().map((cat) => (
              <Link
                key={cat.id}
                href={`#${cat.id}`}
                className="px-4 py-2 rounded-lg bg-tech-card border border-tech-border text-tech-muted-light hover:border-accent hover:text-accent transition-colors"
              >
                {cat.name}
              </Link>
            ))}
          </div>
        </div>

        {/* Platform filter */}
        <div className="mb-12">
          <h2 className="text-lg font-semibold text-white mb-4">
            平台支持
          </h2>
          <div className="flex flex-wrap gap-2">
            {platforms.map((platform) => (
              <span
                key={platform}
                className="px-3 py-1.5 rounded-full bg-tech-card border border-tech-border text-tech-muted-light text-sm"
              >
                {platform}
              </span>
            ))}
          </div>
        </div>

        {/* Product List */}
        <div className="space-y-8">
          {products.map((product) => (
            <article
              key={product.id}
              id={product.id}
              className={`bg-tech-card rounded-2xl p-8 border transition-colors card-hover ${
                product.id === PROCESS_MANAGER_PRODUCT_ID ||
                product.id === GONGXIN_PRODUCT_ID
                  ? "border-accent/45 ring-1 ring-accent/15 hover:border-accent/60"
                  : "border-tech-border hover:border-accent/50"
              }`}
            >
              <div className="flex flex-col md:flex-row md:items-start gap-6">
                <div className="w-20 h-20 rounded-xl bg-accent/20 border border-accent/30 flex items-center justify-center text-accent text-3xl font-bold shrink-0">
                  {product.name.charAt(0)}
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="text-xs text-accent font-medium">
                      {product.categoryName} → {product.subCategory}
                    </span>
                  </div>
                  <h2 className="text-2xl font-semibold text-white mb-2">
                    {product.name}
                  </h2>
                  <p className="text-tech-muted-light mb-4">{product.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {product.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 text-xs rounded-full bg-accent-dim text-accent border border-accent/20"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {product.platforms.map((platform) => (
                      <span
                        key={platform}
                        className="px-2 py-0.5 text-xs rounded bg-tech-black border border-tech-border text-tech-muted-light"
                      >
                        {platform}
                      </span>
                    ))}
                  </div>
                  {(() => {
                    const link = product.link || "#";
                    const isDownload =
                      /\.(zip|exe|msi|dmg|apk)(\?.*)?$/i.test(link) ||
                      /download\.youyacao\.com/i.test(link) ||
                      /lanzouq\.com/i.test(link);
                    const isExternalHttp = /^https?:\/\//i.test(link);
                    const openInNewTab = isDownload || isExternalHttp;
                    const actionText =
                      product.actionText ||
                      (isDownload ? "下载" : "了解更多");

                    if (product.id === GONGXIN_PRODUCT_ID) {
                      return (
                        <div className="space-y-3">
                          <p className="text-tech-muted text-xs leading-relaxed">
                            公测期暂未收费；后续若成本持续走高可能收取少量费用，正式收费前将提前公告。请按设备选择入口（点击在新标签页打开）。
                          </p>
                          <div className="flex flex-col sm:flex-row flex-wrap gap-3">
                            <a
                              href={GONGXIN_CHECK_URL_PC}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn-primary inline-flex items-center justify-center text-sm px-5 py-2.5"
                            >
                              打开 PC 网页端
                            </a>
                            <a
                              href={GONGXIN_CHECK_URL_H5}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn-outline inline-flex items-center justify-center text-sm px-5 py-2.5 border-accent/50 text-accent"
                            >
                              打开手机 H5
                            </a>
                          </div>
                        </div>
                      );
                    }

                    return (
                      <Link
                        href={link}
                        className="inline-flex items-center text-accent font-medium hover:text-accent-hover"
                        target={openInNewTab ? "_blank" : undefined}
                        rel={openInNewTab ? "noopener noreferrer" : undefined}
                      >
                        {actionText}
                        <svg
                          className="w-4 h-4 ml-1"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 5l7 7-7 7"
                          />
                        </svg>
                      </Link>
                    );
                  })()}
                </div>
              </div>
            </article>
          ))}
        </div>

        {products.length === 0 && (
          <div className="text-center py-20 text-tech-muted">
            <p>暂无产品，敬请期待</p>
          </div>
        )}
      </div>
    </div>
  );
}
