import Link from "next/link";
import LegalDocLayout from "@/components/LegalDocLayout";
import { COMPANY_LEGAL_NAME, PRIVACY_CONTACT_EMAIL } from "@/lib/privacy-policies";

export const metadata = {
  title: "关于我们 - 优雅草软件大全",
  description:
    "成都市一颗优雅草科技有限公司 2026 年最新介绍：团队、产品生态、办公与发展规划、国家高新技术企业资质。",
};

export default function AboutPage() {
  return (
    <LegalDocLayout
      title="关于我们"
      subtitle={`${COMPANY_LEGAL_NAME}（优雅草科技）官方介绍 · 优雅草软件大全（www.youyacao.cn）为面向个人用户的 C 端产品聚合与信任入口。`}
      lastUpdated="2026-06-21"
      breadcrumbs={[
        { label: "首页", href: "/" },
        { label: "关于我们" },
      ]}
    >
      {/* 公司概况 */}
      <section id="company" className="mb-14">
        <h2 className="section-title mb-6">公司概况</h2>
        <div className="space-y-4 text-tech-muted-light leading-relaxed">
          <p>
            <strong className="text-white/95">{COMPANY_LEGAL_NAME}</strong>
            （品牌：优雅草科技）是一家以自研软件与创作者工具为核心的科技团队，官网{" "}
            <a
              href="https://www.youyacao.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:text-accent-hover"
            >
              www.youyacao.com
            </a>
            ，C 端产品聚合站{" "}
            <a href="https://www.youyacao.cn" className="text-accent hover:text-accent-hover">
              www.youyacao.cn
            </a>
            （优雅草软件大全）。
          </p>
          <p>
            国家高新技术企业（证书编号：<strong className="text-white/90">GR202251001737</strong>
            ）。我们坚持「代码为生计，文乐养灵魂」，在 AI 创作、效率工具、创作者 SDK、桌面实用工具等方向持续发布原创产品。
          </p>
          <p>
            创始人 <strong className="text-white/90">卓伊凡</strong> 主导多款核心产品的研发与产品方向；更多动态可关注抖音号「卓伊凡」。
          </p>
        </div>
      </section>

      {/* 2026 发展现状 */}
      <section id="status-2026" className="mb-14">
        <h2 className="section-title mb-6">2026 年最新情况</h2>
        <div className="grid md:grid-cols-2 gap-4 mb-6">
          {[
            {
              title: "经营与投入",
              text: "2025 年团队已解决基本债务问题；2026 年起业务与研发投入持续加大，产品发布节奏明显加快，C 端与工具类产品线同步扩张。",
            },
            {
              title: "产品节奏",
              text: "2026 年已陆续发布或更新断网急救箱、进程管理器、看图软件、公信查公测等产品；写作中枢、AI 音乐等平台持续迭代。2026 年 12 月 20 日正式发布优雅草游戏工作室。",
            },
            {
              title: "办公与资产",
              text: "办公地址已升级至成都市青羊区光华北三路；公司计划在 2026 年 9 月前购置自有写字楼，并力争两年内在青羊工业园购置独栋办公研发楼宇。",
            },
            {
              title: "社区与正版",
              text: "官方用户交流群 929353806；开源与商业产品可通过 zhengban.youyacao.com 查询正版授权。",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-tech-border bg-tech-card p-5"
            >
              <h3 className="font-semibold text-accent mb-2">{item.title}</h3>
              <p className="text-sm text-tech-muted-light leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>
        <p className="text-tech-muted-light leading-relaxed">
          我们稳扎稳打、边盈利边发展，追求健康可持续；不接第三方广告，不以骚扰式变现打扰用户——付费产品支撑更长期的服务与研发。
        </p>
      </section>

      {/* 团队 */}
      <section id="team" className="mb-14">
        <h2 className="section-title mb-6">团队情况</h2>
        <ul className="space-y-3 text-tech-muted-light">
          <li className="flex gap-2">
            <span className="text-accent">·</span>
            <span>
              研发人员以能沉下心做产品为导向，覆盖 Electron / Web 前端、Node 后端、Windows 桌面、UniApp 移动端与大模型应用集成等方向。
            </span>
          </li>
          <li className="flex gap-2">
            <span className="text-accent">·</span>
            <span>
              产品从「解决团队自身痛点」出发再推向公众（如看图软件、进程管理、断网急救等），强调实用、无广告、可卸载/可审计。
            </span>
          </li>
          <li className="flex gap-2">
            <span className="text-accent">·</span>
            <span>
              2025 年发展期间，九江街道办蛟龙社区党群服务中心曾给予大力支持，优雅草科技铭记于心；双流区大渡路 33 号仍为发展基地之一。
            </span>
          </li>
        </ul>
      </section>

      {/* 产品生态 */}
      <section id="products" className="mb-14">
        <h2 className="section-title mb-6">产品与生态</h2>
        <p className="text-tech-muted-light mb-4 leading-relaxed">
          优雅草软件大全仅收录<strong className="text-white/90">自研官方产品</strong>，不提供第三方软件下载。当前重点方向包括：
        </p>
        <ul className="space-y-2 text-tech-muted-light mb-6">
          <li>· 最新主推：优雅草 Lito v1.1.0（Windows 轻量办公 · 纯本地 · 无广告）</li>
          <li>· AI 创作：写作中枢、超自然 AI 音乐平台</li>
          <li>· 创作者 SDK：yeditor、Markdown 编辑器 SDK</li>
          <li>· 桌面效率：断网急救箱、进程管理器、免费看图、推流助手等</li>
          <li>· 公共服务参考：公信查（PC + H5，公测）</li>
        </ul>
        <Link href="/products" className="btn-primary inline-flex">
          浏览全部产品
        </Link>
      </section>

      {/* 平台说明 */}
      <section id="platform" className="mb-14">
        <h2 className="section-title mb-6">平台说明（软件大全）</h2>
        <ul className="space-y-3 text-tech-muted-light">
          {[
            "本站仅收录优雅草科技自研产品，链接指向官方演示或下载地址",
            "不提供第三方软件下载，所有版本以本站或产品官网公示为准",
            "部分产品开源可查，商业产品支持正版授权查询",
            "更新日志与版本号公开透明，长期维护而非一次性发布",
          ].map((item) => (
            <li key={item} className="flex gap-2">
              <span className="text-accent">✓</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 安全与隐私 */}
      <section id="safety" className="mb-14">
        <h2 className="section-title mb-6">安全与隐私</h2>
        <ul className="space-y-3 text-tech-muted-light mb-6">
          {[
            "不植入第三方广告，不嵌入恶意代码，不强制捆绑",
            "各软件隐私处理方式不同：本地工具默认不上传个人文件；联网 AI 产品会说明上传内容与用途",
            "请按产品查看单独隐私政策，而非「一刀切」",
          ].map((item) => (
            <li key={item} className="flex gap-2">
              <span className="text-accent">✓</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <Link href="/privacy" className="btn-outline inline-flex border-accent/50 text-accent">
          进入隐私政策中心
        </Link>
      </section>

      {/* 办公地址 */}
      <section id="address" className="mb-14">
        <h2 className="section-title mb-6">办公与发展地址</h2>
        <div className="rounded-xl border border-tech-border bg-tech-card p-6 text-tech-muted-light text-sm leading-relaxed space-y-3">
          <p>
            <strong className="text-white">办公地址：</strong>
            成都市青羊区光华北三路98号16栋9层905号D003号（自编号）。公司在 2026 年 9 月前会买好属于自己的写字楼，并且在两年内在青羊工业园里买一栋写字楼。
          </p>
          <p>
            <strong className="text-white">发展基地：</strong>
            成都市双流区大渡路33号。
          </p>
        </div>
      </section>

      {/* 加入我们 */}
      <section id="join">
        <h2 className="section-title mb-6">加入我们 & 联系我们</h2>
        <p className="text-tech-muted-light leading-relaxed mb-4">
          欢迎对创作、工程与产品有热情的朋友交流合作。商务与合作：{PRIVACY_CONTACT_EMAIL}；官方用户交流群：929353806。
        </p>
        <p className="text-tech-muted text-sm">
          正如卓伊凡所说：「其实靠谱的软件研发团队很少。」我们愿意成为那少数的、靠谱的一支。
        </p>
      </section>
    </LegalDocLayout>
  );
}
