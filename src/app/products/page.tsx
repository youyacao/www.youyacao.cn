import Link from "next/link";
import productsData from "@/data/products.json";
import categoriesData from "@/data/categories.json";

export const metadata = {
  title: "产品大全 - 优雅草软件大全",
  description:
    "浏览优雅草科技全部软件产品，包括AI写作工具、AI音乐处理平台、创作者工具等。",
};

export default function ProductsPage() {
  const products = productsData;
  const platforms = ["Windows", "macOS", "Android", "Web应用", "跨平台"];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-elegant-forest to-elegant-grass text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">产品大全</h1>
          <p className="text-elegant-cream/90 max-w-2xl">
            优雅草科技自研软件一览，涵盖AI创作工具、创作者工具、效率工具等
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Categories sidebar / filter - simplified for now */}
        <div className="mb-12">
          <h2 className="text-lg font-semibold text-elegant-forest mb-4">
            产品分类
          </h2>
          <div className="flex flex-wrap gap-2">
            {categoriesData.map((cat) => (
              <Link
                key={cat.id}
                href={`#${cat.id}`}
                className="px-4 py-2 rounded-lg bg-elegant-cream text-elegant-grass hover:bg-elegant-grass hover:text-white transition-colors"
              >
                {cat.name}
              </Link>
            ))}
          </div>
        </div>

        {/* Platform filter */}
        <div className="mb-12">
          <h2 className="text-lg font-semibold text-elegant-forest mb-4">
            平台支持
          </h2>
          <div className="flex flex-wrap gap-2">
            {platforms.map((platform) => (
              <span
                key={platform}
                className="px-3 py-1.5 rounded-full bg-gray-100 text-gray-600 text-sm"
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
              id={product.category}
              className="bg-white rounded-2xl p-8 border border-gray-100 hover:shadow-lg transition-shadow"
            >
              <div className="flex flex-col md:flex-row md:items-start gap-6">
                <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-elegant-grass to-elegant-mint flex items-center justify-center text-white text-3xl font-bold shrink-0">
                  {product.name.charAt(0)}
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="text-xs text-elegant-grass font-medium">
                      {product.categoryName} → {product.subCategory}
                    </span>
                  </div>
                  <h2 className="text-2xl font-semibold text-elegant-forest mb-2">
                    {product.name}
                  </h2>
                  <p className="text-gray-600 mb-4">{product.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {product.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 text-xs rounded-full bg-elegant-cream text-elegant-grass"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {product.platforms.map((platform) => (
                      <span
                        key={platform}
                        className="px-2 py-0.5 text-xs rounded bg-gray-100 text-gray-600"
                      >
                        {platform}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={product.link || "#"}
                    className="inline-flex items-center text-elegant-grass font-medium hover:text-elegant-mint"
                  >
                    了解更多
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
                </div>
              </div>
            </article>
          ))}
        </div>

        {products.length === 0 && (
          <div className="text-center py-20 text-gray-500">
            <p>暂无产品，敬请期待</p>
          </div>
        )}
      </div>
    </div>
  );
}
