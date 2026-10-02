import Link from "next/link";
import {
  PLATFORM_OPTIONS,
  getAllCategories,
  getAllProducts,
  sortProductsForDisplay,
} from "@/lib/catalog";
import MeigongShowcase from "@/components/MeigongShowcase";
import { SOFTBID_SCREENSHOTS } from "@/components/SoftBidShowcase";
import { PICTURE_VIEWER_SCREENSHOTS } from "@/components/PictureViewerShowcase";
import { CLEANER_SCREENSHOTS } from "@/lib/cleaner-screenshots";

const FEATURED_PRODUCT_ID = "youyacao-aimeigong";
const SOFTBID_PRODUCT_ID = "softbid-ruanbiao";
const PICTURE_VIEWER_PRODUCT_ID = "youyacao-picture-viewer";
const CLEANER_PRODUCT_ID = "youyacao-cleaner";

export const metadata = {
  title: "产品大全 - 优雅草软件大全",
  description:
    "浏览优雅草科技全部软件产品，包括AI美工、软标网、清理器、人机盾、AI写作与效率工具等。",
};

export const dynamic = "force-dynamic";

export default function ProductsPage() {
  const products = sortProductsForDisplay(getAllProducts());
  const platforms = [...PLATFORM_OPTIONS];

  return (
    <div className="min-h-screen">
      <MeigongShowcase />

      <div className="border-b border-tech-border bg-tech-darker py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-4 text-white">产品大全</h1>
          <p className="text-tech-muted-light max-w-2xl">
            优雅草科技自研软件一览。最新主推{" "}
            <strong className="text-violet-300">优雅草 AI 美工平台</strong>
            （电商视觉创作 · 画布工作流 · 算力计费）；其余产品按列表默认排列。
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-12">
          <h2 className="text-lg font-semibold text-white mb-4">产品分类</h2>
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

        <div className="mb-12">
          <h2 className="text-lg font-semibold text-white mb-4">平台支持</h2>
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

        <div className="space-y-8">
          {products.map((product) => (
            <article
              key={product.id}
              id={product.id}
              className={`bg-tech-card rounded-2xl p-8 border transition-colors card-hover ${
                product.id === FEATURED_PRODUCT_ID
                  ? "border-violet-400/45 ring-1 ring-violet-400/15 hover:border-violet-400/60"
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
                  <h2 className="text-2xl font-semibold text-white mb-2">{product.name}</h2>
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
                      product.actionText || (isDownload ? "下载" : "了解更多");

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

              {product.id === SOFTBID_PRODUCT_ID && (
                <div className="mt-8 pt-8 border-t border-tech-border">
                  <h3 className="text-sm font-semibold text-white mb-4">平台截图</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {SOFTBID_SCREENSHOTS.map((shot) => (
                      <figure
                        key={shot.src}
                        className="rounded-xl overflow-hidden border border-tech-border bg-tech-black/40"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={shot.src}
                          alt={shot.alt}
                          loading="lazy"
                          className="w-full h-auto object-cover object-top"
                        />
                      </figure>
                    ))}
                  </div>
                </div>
              )}

              {product.id === CLEANER_PRODUCT_ID && (
                <div className="mt-8 pt-8 border-t border-tech-border">
                  <h3 className="text-sm font-semibold text-white mb-4">产品截图</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {CLEANER_SCREENSHOTS.map((shot) => (
                      <figure
                        key={shot.src}
                        className="rounded-xl overflow-hidden border border-tech-border bg-tech-black/40"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={shot.src}
                          alt={shot.alt}
                          loading="lazy"
                          className="w-full h-auto object-cover object-top"
                        />
                      </figure>
                    ))}
                  </div>
                </div>
              )}

              {product.id === PICTURE_VIEWER_PRODUCT_ID && (
                <div className="mt-8 pt-8 border-t border-tech-border">
                  <h3 className="text-sm font-semibold text-white mb-4">产品截图</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {PICTURE_VIEWER_SCREENSHOTS.map((shot) => (
                      <figure
                        key={shot.src}
                        className="rounded-xl overflow-hidden border border-tech-border bg-tech-black/40"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={shot.src}
                          alt={shot.alt}
                          loading="lazy"
                          className="w-full h-auto object-cover object-top"
                        />
                      </figure>
                    ))}
                  </div>
                </div>
              )}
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
