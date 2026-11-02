import Link from "next/link";
import type { Metadata } from "next";
import {
  DIGICARD_FEATURES,
  DIGICARD_MP_SEARCH_NAME,
  DIGICARD_RELEASE_DATE,
  DIGICARD_SCREENSHOTS,
  DIGICARD_TECH_STACK,
  DIGICARD_VERSION,
  DIGICARD_VIP_POINTS,
} from "@/lib/digicard";

export const metadata: Metadata = {
  title: `优雅草递个名片 v${DIGICARD_VERSION} - 优雅草软件大全`,
  description:
    "优雅草递个名片：面向个人、企业和店铺的电子名片微信小程序。名片创建、分享海报、名片夹与发现广场；基础免费，Plus VIP 可选；永久不接入第三方广告。v1.0.4 已正式发布。",
};

export default function DigicardPage() {
  const heroShot = DIGICARD_SCREENSHOTS[0];

  return (
    <div className="min-h-screen">
      <section className="relative overflow-hidden border-b border-tech-border min-h-[70vh] flex flex-col justify-end">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
          style={{ backgroundImage: `url(${heroShot.src})` }}
          aria-hidden
        />
        <div className="absolute inset-0 bg-gradient-to-r from-tech-black via-tech-black/90 to-tech-black/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-tech-black via-tech-black/40 to-tech-black/30" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_70%_at_75%_35%,rgba(34,211,238,0.14),transparent)] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 lg:py-28 w-full">
          <nav className="text-sm text-tech-muted mb-8">
            <Link href="/" className="hover:text-accent transition-colors">
              首页
            </Link>
            <span className="mx-2 opacity-50">/</span>
            <Link href="/products" className="hover:text-accent transition-colors">
              产品大全
            </Link>
            <span className="mx-2 opacity-50">/</span>
            <span className="text-tech-muted-light">递个名片</span>
          </nav>

          <p className="text-accent text-sm font-semibold tracking-wide mb-3">
            微信小程序 · 电子名片 · 无第三方广告 · v{DIGICARD_VERSION}
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight max-w-3xl">
            优雅草递个名片
          </h1>
          <p className="mt-5 text-lg md:text-xl text-tech-muted-light max-w-2xl leading-relaxed">
            面向个人、企业和店铺的电子名片应用。见面当场就能递出、被记住，之后还能被再次找到——把相互发现做成社交的一部分。
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#how-to-use"
              className="btn-primary min-h-[48px] px-8 text-base shadow-lg shadow-accent/20"
            >
              微信搜索打开
            </a>
            <a href="#features" className="btn-outline min-h-[48px] px-6">
              主要功能
            </a>
            <Link
              href="/privacy/youyacao-digicard"
              className="btn-outline min-h-[48px] px-6 border-tech-border text-tech-muted-light hover:border-accent hover:text-accent hover:bg-transparent"
            >
              隐私政策
            </Link>
          </div>

          <p className="mt-6 text-xs text-tech-muted">
            {DIGICARD_RELEASE_DATE} 正式发布 · 成都市一颗优雅草科技有限公司 · 卓伊凡团队
          </p>
        </div>
      </section>

      <section className="border-b border-tech-border bg-tech-darker/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { t: "基础免费", d: "模板与核心能力开放使用" },
            { t: "永久无广告", d: "不接入任何第三方广告" },
            { t: "发现广场", d: "按行业 / 地区认识人" },
            { t: "Plus VIP", d: "进阶展示额度可选付费" },
          ].map((item) => (
            <div key={item.t} className="text-center md:text-left">
              <p className="text-white font-semibold">{item.t}</p>
              <p className="text-sm text-tech-muted mt-1">{item.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="how-to-use" className="border-b border-tech-border scroll-mt-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <h2 className="section-title mb-4">如何使用</h2>
          <p className="text-tech-muted-light leading-relaxed mb-6">
            以微信小程序为主要入口。打开微信，在顶部搜索框输入小程序名称即可进入：
          </p>
          <div className="rounded-2xl border border-accent/35 bg-accent/10 px-6 py-5 text-center">
            <p className="text-sm text-tech-muted mb-1">微信内搜索</p>
            <p className="text-2xl md:text-3xl font-bold text-accent tracking-wide">
              {DIGICARD_MP_SEARCH_NAME}
            </p>
          </div>
          <p className="text-sm text-tech-muted mt-4 leading-relaxed">
            用户端与后台管理员使用各自的账号体系。正式小程序使用微信登录；请仅通过微信官方小程序入口使用，谨防仿冒。
          </p>
        </div>
      </section>

      <section className="border-b border-tech-border bg-tech-darker">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <h2 className="section-title mb-6">研发背景</h2>
          <div className="space-y-4 text-tech-muted-light text-base md:text-lg leading-relaxed">
            <p>
              近几个月，卓伊凡团队多次外出参会。会场上反复出现同一类情况：不少同事的纸质名片已经弄丢，也有人本来就没有名片；团队自己有时也会忘记随身携带。遇到加好友、刚认识的人想交换联系方式时，往往没法立刻把名片递出去。
            </p>
            <p>
              卓伊凡把名片看成每个人的标签。一张名片同时建立起个人的基础形象和企业形象。更快的社交方式，需要在见面当时就能递出、被记住，之后也能被再次找到。
            </p>
            <p>
              递个名片因此把相互发现做成社交的一部分：发展关系，也展示自己。广场可以按行业和企业筛选已经加入的名片。用户既能把自己的名片分享出去，也能顺着行业去认识人、拓展业务。产品由此诞生。
            </p>
            <p>
              运营上不接入任何第三方广告，以免费与付费双驱动：基础使用免费开放，进阶能力通过付费补充，两条路径一起支撑产品持续运营。
            </p>
          </div>
        </div>
      </section>

      <section id="features" className="border-b border-tech-border scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <h2 className="section-title mb-3">主要功能</h2>
          <p className="text-tech-muted-light mb-10 max-w-2xl">
            名片创建、资料展示、分享与收藏，配套管理后台用于名片管理、审核、举报处理和运营配置。
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {DIGICARD_FEATURES.map((item, i) => (
              <div
                key={item.title}
                className="rounded-xl border border-tech-border bg-tech-card/40 p-6 hover:border-accent/40 transition-colors"
                style={{ animationDelay: `${i * 30}ms` }}
              >
                <h3 className="text-white font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-tech-muted-light text-sm md:text-base leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="vip" className="border-b border-tech-border bg-tech-darker scroll-mt-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <h2 className="section-title mb-3">Plus VIP 权益</h2>
          <p className="text-tech-muted-light mb-8">
            模板与基础功能继续免费；Plus VIP 主要提升每张名片的产品介绍额度与默认展示条数。
          </p>
          <ul className="space-y-4">
            {DIGICARD_VIP_POINTS.map((point) => (
              <li key={point.slice(0, 36)} className="flex gap-3 text-tech-muted-light leading-relaxed">
                <span className="text-accent shrink-0 mt-1">·</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
          <p className="text-sm text-tech-muted mt-8">
            价格、购买开关与退款说明以小程序内「我的 → Plus VIP」及后台配置为准；正式购买需完成支付联调与平台验收。
          </p>
        </div>
      </section>

      <section id="screenshots" className="border-b border-tech-border scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <h2 className="section-title mb-3">产品截图</h2>
          <p className="text-tech-muted-light mb-10">微信小程序真实界面。</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4">
            {DIGICARD_SCREENSHOTS.map((shot) => (
              <figure
                key={shot.src}
                className="group rounded-xl overflow-hidden border border-tech-border bg-tech-card/40 hover:border-accent/45 transition-all duration-300 hover:-translate-y-0.5"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={shot.src}
                  alt={shot.alt}
                  loading="lazy"
                  className="w-full h-auto object-cover object-top group-hover:opacity-95 transition-opacity"
                />
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-tech-border bg-tech-darker">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h2 className="section-title mb-3">当前版本</h2>
          <p className="text-tech-muted-light leading-relaxed mb-6">
            <strong className="text-white font-semibold">v{DIGICARD_VERSION}</strong> 已于{" "}
            <strong className="text-white font-semibold">{DIGICARD_RELEASE_DATE}</strong>{" "}
            正式发布微信小程序并投入运营。这是优雅草递个名片的首次公开版本。
          </p>
          <h3 className="text-white font-semibold mb-4">技术栈</h3>
          <div className="overflow-x-auto rounded-xl border border-tech-border">
            <table className="w-full text-left text-sm min-w-[420px]">
              <thead>
                <tr className="bg-tech-card border-b border-tech-border">
                  <th className="px-5 py-3 font-semibold text-white w-28">模块</th>
                  <th className="px-5 py-3 font-semibold text-white">技术</th>
                </tr>
              </thead>
              <tbody>
                {DIGICARD_TECH_STACK.map((row, i) => (
                  <tr
                    key={row.layer}
                    className={
                      i % 2 === 0
                        ? "bg-tech-black/40 border-b border-tech-border/60"
                        : "bg-tech-card/30 border-b border-tech-border/60"
                    }
                  >
                    <td className="px-5 py-3 text-accent font-medium whitespace-nowrap">
                      {row.layer}
                    </td>
                    <td className="px-5 py-3 text-tech-muted-light leading-relaxed">
                      {row.tech}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-accent/10 via-transparent to-transparent pointer-events-none" />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20 text-center">
          <h2 className="section-title mb-4">马上递一张名片</h2>
          <p className="text-tech-muted-light mb-8 leading-relaxed">
            微信搜索「{DIGICARD_MP_SEARCH_NAME}」，创建你的电子名片，见面就能递出去。
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a href="#how-to-use" className="btn-primary min-h-[48px] px-10">
              查看打开方式
            </a>
            <Link href="/products" className="btn-outline min-h-[48px] px-6">
              返回产品大全
            </Link>
            <Link
              href="/terms/youyacao-digicard"
              className="btn-outline min-h-[48px] px-6 border-tech-border text-tech-muted-light hover:border-accent hover:text-accent hover:bg-transparent"
            >
              用户协议
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
