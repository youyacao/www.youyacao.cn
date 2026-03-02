import Link from "next/link";
import productsData from "@/data/products.json";
import categoriesData from "@/data/categories.json";

export default function HomePage() {
  const featuredProducts = productsData.filter((p) => p.featured);
  const categories = categoriesData;

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-elegant-forest via-elegant-grass to-elegant-mint text-white overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              优雅草软件大全
            </h1>
            <p className="text-xl text-elegant-cream/90 mb-8 leading-relaxed">
              优雅草科技官方C端软件聚合平台。本站收录优雅草科技自研原创软件产品，
              涵盖AI创作工具、效率工具、创作者工具等多个方向。
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/products" className="btn-primary bg-white text-elegant-grass hover:bg-elegant-cream">
                浏览全部产品
              </Link>
              <Link href="/about" className="btn-outline border-white text-white hover:bg-white hover:text-elegant-grass">
                了解更多
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-gray-50">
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
                className="bg-white p-6 rounded-xl shadow-sm text-center card-hover"
              >
                <h3 className="font-semibold text-elegant-grass mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.desc}</p>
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
              className="text-elegant-grass hover:text-elegant-mint font-medium"
            >
              查看全部 →
            </Link>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {featuredProducts.map((product) => (
              <Link
                key={product.id}
                href={product.link || "#"}
                className="group block bg-white rounded-2xl p-8 border border-gray-100 card-hover"
              >
                <div className="flex items-start gap-6">
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-elegant-grass to-elegant-mint flex items-center justify-center text-white text-2xl font-bold shrink-0">
                    {product.name.charAt(0)}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-elegant-forest group-hover:text-elegant-grass transition-colors mb-2">
                      {product.name}
                    </h3>
                    <p className="text-gray-600 mb-4">{product.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {product.tags.slice(0, 4).map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 text-xs rounded-full bg-elegant-cream text-elegant-grass"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Categories - 全面成熟解决方案 */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title text-center mb-4">全面 mature 解决方案</h2>
          <p className="text-center text-gray-600 mb-16 max-w-2xl mx-auto">
            覆盖AI创作、效率办公、娱乐互动等多方向，为创作者与技术爱好者提供一站式软件生态
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((cat) => (
              <div
                key={cat.id}
                className="bg-white rounded-2xl p-6 border border-gray-100 card-hover"
              >
                <h3 className="text-lg font-semibold text-elegant-forest mb-2">
                  {cat.name}
                </h3>
                <p className="text-gray-600 text-sm mb-4">{cat.description}</p>
                <div className="flex flex-wrap gap-2">
                  {cat.children.map((child) => (
                    <span
                      key={child.id}
                      className="px-2 py-1 text-xs rounded bg-elegant-cream text-elegant-grass"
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
          <h2 className="section-title text-center mb-16">为什么选择我们</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { num: "原创", label: "自研产品" },
              { num: "长期", label: "持续维护" },
              { num: "纯净", label: "无广告体验" },
              { num: "1对1", label: "专属支持" },
            ].map((item) => (
              <div key={item.label}>
                <div className="text-3xl md:text-4xl font-bold text-elegant-grass mb-2">
                  {item.num}
                </div>
                <div className="text-gray-600">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Slogan */}
      <section className="py-16 bg-elegant-cream/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xl md:text-2xl text-elegant-forest font-medium leading-relaxed">
            优雅草科技始终坚持「代码为生计，文乐养灵魂」的理念，
            构建属于创作者与技术爱好者的优质软件生态。
          </p>
        </div>
      </section>
    </div>
  );
}
