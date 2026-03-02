export const metadata = {
  title: "关于我们 - 优雅草软件大全",
  description: "了解优雅草软件大全平台说明、安全说明、更新机制。",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-elegant-forest to-elegant-grass text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">关于我们</h1>
          <p className="text-elegant-cream/90 max-w-2xl">
            优雅草软件大全是优雅草科技官方推出的C端软件聚合平台
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* 介绍 */}
        <section className="mb-16">
          <h2 className="section-title mb-6">平台介绍</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            优雅草软件大全，是优雅草科技官方推出的C端软件聚合平台。
            本站收录优雅草科技自研原创软件产品，涵盖AI创作工具、效率工具、创作者工具等多个方向。
          </p>
          <p className="text-gray-600 leading-relaxed">
            优雅草科技始终坚持「代码为生计，文乐养灵魂」的理念，
            构建属于创作者与技术爱好者的优质软件生态。
          </p>
        </section>

        {/* 平台说明 */}
        <section id="platform" className="mb-16">
          <h2 className="section-title mb-6">平台说明</h2>
          <ul className="space-y-3 text-gray-600">
            <li className="flex items-start gap-2">
              <span className="text-elegant-grass mt-0.5">•</span>
              <span>本站仅收录优雅草科技自研产品</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-elegant-grass mt-0.5">•</span>
              <span>不提供第三方软件下载</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-elegant-grass mt-0.5">•</span>
              <span>所有软件为官方发布版本</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-elegant-grass mt-0.5">•</span>
              <span>所有更新记录公开透明</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-elegant-grass mt-0.5">•</span>
              <span>部分产品开源可查</span>
            </li>
          </ul>
        </section>

        {/* 安全说明 */}
        <section id="safety" className="mb-16">
          <h2 className="section-title mb-6">安全说明</h2>
          <ul className="space-y-3 text-gray-600">
            <li className="flex items-start gap-2">
              <span className="text-elegant-grass mt-0.5">✓</span>
              <span>不植入广告</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-elegant-grass mt-0.5">✓</span>
              <span>不嵌入恶意代码</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-elegant-grass mt-0.5">✓</span>
              <span>不强制捆绑</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-elegant-grass mt-0.5">✓</span>
              <span>不收集无必要用户信息</span>
            </li>
          </ul>
        </section>

        {/* 更新机制 */}
        <section className="mb-16">
          <h2 className="section-title mb-6">更新机制</h2>
          <ul className="space-y-3 text-gray-600">
            <li className="flex items-start gap-2">
              <span className="text-elegant-grass mt-0.5">•</span>
              <span>所有软件支持版本号公示</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-elegant-grass mt-0.5">•</span>
              <span>更新日志公开透明</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-elegant-grass mt-0.5">•</span>
              <span>长期维护，不做一次性产品</span>
            </li>
          </ul>
        </section>

        {/* 加入我们 */}
        <section id="join">
          <h2 className="section-title mb-6">加入我们</h2>
          <p className="text-gray-600 leading-relaxed">
            欢迎对创作、技术有热情的朋友加入优雅草科技。如有意向，请通过商务合作邮箱联系我们。
          </p>
        </section>
      </div>
    </div>
  );
}
