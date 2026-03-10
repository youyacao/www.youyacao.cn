export const metadata = {
  title: "关于我们 - 优雅草软件大全",
  description: "了解优雅草软件大全平台说明、安全说明、更新机制。",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="border-b border-tech-border bg-tech-darker py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-4 text-white">关于我们</h1>
          <p className="text-tech-muted-light max-w-2xl">
            优雅草软件大全是优雅草科技官方推出的C端软件聚合平台
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* 产品定位 */}
        <section className="mb-16">
          <h2 className="section-title mb-6">产品定位</h2>
          <p className="text-tech-muted-light leading-relaxed mb-4">
            优雅草软件大全是优雅草科技重磅产品之一，同时也是开源产品之一。
            本站是优雅草科技官方面向个人用户（C端）打造的软件聚合平台与品牌信任入口，
            收录优雅草科技自研原创软件产品，涵盖AI创作工具、效率工具、创作者工具等多个方向。
          </p>
          <p className="text-tech-muted-light leading-relaxed mb-4">
            优雅草科技已在2025年一整年时间解决基本债务问题，2026年起持续上升。
            未来在软件开发领域的投入与产品发布将更加积极、更加迅速。优雅草科技IP以卓伊凡发布，
            更多动态可关注抖音号「卓伊凡」。团队业绩突飞猛涨，软件研发投入将逐渐增多，
            我们稳扎稳打、边盈利边发展，健康可持续发展，未来将涉及更多领域。
            优雅草科技研发人员均为可沉下心来安心搞研发的人。
          </p>
          <p className="text-tech-muted-light leading-relaxed">
            优雅草科技始终坚持「代码为生计，文乐养灵魂」的理念，
            构建属于创作者与技术爱好者的优质软件生态。
          </p>
        </section>

        {/* 由来与愿景 */}
        <section className="mb-16">
          <h2 className="section-title mb-6">由来与愿景</h2>
          <p className="text-tech-muted-light leading-relaxed mb-4">
            本开源产品站寄托着一份纪念——献给一位离开的大佬。我们希望通过持续迭代与开源，
            让更多开发者与用户感受到技术的温度。
          </p>
          <p className="text-tech-muted-light leading-relaxed mb-4">
            早年，卓伊凡在大一接触了新云 ASP 系统，那个系统曾帮助他在校期间赚取生活费，
            也在很长一段时间里影响着国内下载站生态。时至今日，新云 ASP 仍被不少站点沿用。
            优雅草科技希望在此基础上，打造一款更符合当下需求的下载站系统，延续那份对技术与产品的热忱。
          </p>
          <p className="text-tech-muted-light leading-relaxed">
            后续，我们将陆续发布更多软件产品，用简单直接的方式证明研发实力，
            争取更多稳定的合作。正如卓伊凡所说：「其实靠谱的软件研发团队很少。」
            我们愿意成为那少数的、靠谱的一支。
          </p>
        </section>

        {/* 技术栈 */}
        <section className="mb-16">
          <h2 className="section-title mb-6">技术栈</h2>
          <p className="text-tech-muted-light leading-relaxed mb-4">
            本站采用 Node.js 后端 + TypeScript 前端技术栈，基于 Next.js 构建，
            追求高性能、易维护与良好的开发者体验。即将正式发布，敬请期待。
          </p>
        </section>

        {/* 平台说明 */}
        <section id="platform" className="mb-16">
          <h2 className="section-title mb-6">平台说明</h2>
          <ul className="space-y-3 text-tech-muted-light">
            <li className="flex items-start gap-2">
              <span className="text-accent mt-0.5">•</span>
              <span>本站仅收录优雅草科技自研产品</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-accent mt-0.5">•</span>
              <span>不提供第三方软件下载</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-accent mt-0.5">•</span>
              <span>所有软件为官方发布版本</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-accent mt-0.5">•</span>
              <span>所有更新记录公开透明</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-accent mt-0.5">•</span>
              <span>部分产品开源可查</span>
            </li>
          </ul>
        </section>

        {/* 安全说明 */}
        <section id="safety" className="mb-16">
          <h2 className="section-title mb-6">安全说明</h2>
          <ul className="space-y-3 text-tech-muted-light">
            <li className="flex items-start gap-2">
              <span className="text-accent mt-0.5">✓</span>
              <span>不植入广告</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-accent mt-0.5">✓</span>
              <span>不嵌入恶意代码</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-accent mt-0.5">✓</span>
              <span>不强制捆绑</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-accent mt-0.5">✓</span>
              <span>不收集无必要用户信息</span>
            </li>
          </ul>
        </section>

        {/* 更新机制 */}
        <section className="mb-16">
          <h2 className="section-title mb-6">更新机制</h2>
          <ul className="space-y-3 text-tech-muted-light">
            <li className="flex items-start gap-2">
              <span className="text-accent mt-0.5">•</span>
              <span>所有软件支持版本号公示</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-accent mt-0.5">•</span>
              <span>更新日志公开透明</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-accent mt-0.5">•</span>
              <span>长期维护，不做一次性产品</span>
            </li>
          </ul>
        </section>

        {/* 加入我们 */}
        <section id="join">
          <h2 className="section-title mb-6">加入我们</h2>
          <p className="text-tech-muted-light leading-relaxed">
            欢迎对创作、技术有热情的朋友加入优雅草科技。如有意向，请通过商务合作邮箱联系我们。
          </p>
        </section>
      </div>
    </div>
  );
}
