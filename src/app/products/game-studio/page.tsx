import Link from "next/link";
import type { Metadata } from "next";
import {
  GAME_STUDIO_CURRENT_GAME,
  GAME_STUDIO_FEATURES,
  GAME_STUDIO_FLOW,
  GAME_STUDIO_PROMISES,
  GAME_STUDIO_RELEASE_DATE,
  GAME_STUDIO_SCREENSHOTS,
  GAME_STUDIO_SERVICES,
  GAME_STUDIO_URL,
} from "@/lib/game-studio";

export const metadata: Metadata = {
  title: "优雅草游戏工作室 - 优雅草软件大全",
  description:
    "优雅草游戏工作室 2026 年 12 月 20 日正式发布：优雅草科技旗下工作室，面向《明日之后》提供企业化代肝、训练、打榜和巅峰赛专项服务。官网 game.youyacao.com，电脑与手机 H5 共用。",
};

export default function GameStudioPage() {
  const heroShot = GAME_STUDIO_SCREENSHOTS[0];

  return (
    <div className="min-h-screen">
      <section className="relative overflow-hidden border-b border-tech-border min-h-[72vh] flex flex-col justify-end">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
          style={{ backgroundImage: `url(${heroShot.src})` }}
          aria-hidden
        />
        <div className="absolute inset-0 bg-gradient-to-r from-tech-black via-tech-black/92 to-tech-black/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-tech-black via-tech-black/40 to-tech-black/30" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_70%_at_75%_35%,rgba(16,185,129,0.16),transparent)] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 lg:py-28 w-full">
          <nav className="text-sm text-tech-muted mb-8">
            <Link href="/" className="hover:text-emerald-400 transition-colors">
              首页
            </Link>
            <span className="mx-2 opacity-50">/</span>
            <Link href="/products" className="hover:text-emerald-400 transition-colors">
              产品大全
            </Link>
            <span className="mx-2 opacity-50">/</span>
            <span className="text-tech-muted-light">游戏工作室</span>
          </nav>

          <p className="text-emerald-400 text-sm font-semibold tracking-wide mb-3">
            {GAME_STUDIO_RELEASE_DATE} 正式发布 · 当前支持《{GAME_STUDIO_CURRENT_GAME}》 · PC / H5
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight max-w-3xl">
            优雅草游戏工作室
          </h1>
          <p className="mt-5 text-lg md:text-xl text-tech-muted-light max-w-2xl leading-relaxed">
            优雅草科技旗下工作室，由卓伊凡领衔。面向《{GAME_STUDIO_CURRENT_GAME}》提供企业化代肝、训练、打榜和巅峰赛专项服务。电脑浏览器和手机都打开同一官网。
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={GAME_STUDIO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center min-h-[48px] px-8 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-white font-semibold transition-colors shadow-lg shadow-emerald-500/25"
            >
              进入官网 game.youyacao.com
            </a>
            <a href="#services" className="btn-outline min-h-[48px] px-6">
              服务与套餐
            </a>
            <Link
              href="/privacy/youyacao-game-studio"
              className="btn-outline min-h-[48px] px-6 border-tech-border text-tech-muted-light hover:border-emerald-400 hover:text-emerald-300 hover:bg-transparent"
            >
              隐私政策
            </Link>
          </div>

          <p className="mt-6 text-xs text-tech-muted leading-relaxed max-w-2xl">
            成都市一颗优雅草科技有限公司 · 优雅草科技成立于 2015 年，国家高新技术企业 ·
            根据后续发展会陆续支持更多平台
          </p>
        </div>
      </section>

      <section className="border-b border-tech-border bg-tech-darker/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {GAME_STUDIO_PROMISES.map((item) => (
            <div key={item.title} className="text-center sm:text-left">
              <p className="text-white font-semibold">{item.title}</p>
              <p className="text-sm text-tech-muted mt-1">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-b border-tech-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h2 className="section-title mb-6">正式发布</h2>
          <div className="space-y-4 text-tech-muted-light leading-relaxed">
            <p>
              {GAME_STUDIO_RELEASE_DATE}，优雅草科技正式发布优雅草游戏工作室。同日上线官网{" "}
              <a
                href={GAME_STUDIO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-300 hover:underline"
              >
                game.youyacao.com
              </a>
              ，并同步开放老板工作台与管理后台。
            </p>
            <p>
              发布内容包括官网展示、短信注册登录、选服下单、支付宝支付、订单进度、验收评价、售后、自助开票，以及后台人员登记和订单分配。
            </p>
          </div>
        </div>
      </section>

      <section id="services" className="border-b border-tech-border bg-tech-darker scroll-mt-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h2 className="section-title mb-3">四类服务</h2>
          <p className="text-tech-muted-light mb-8">
            当前共 4 类服务、24 个套餐。具体价格以官网公示为准。
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {GAME_STUDIO_SERVICES.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-tech-border bg-tech-card/40 p-6"
              >
                <h3 className="text-white font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-tech-muted-light leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-tech-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <h2 className="section-title mb-10">功能概览</h2>
          <div className="space-y-8">
            {GAME_STUDIO_FEATURES.map((block) => (
              <div key={block.title}>
                <h3 className="text-white font-semibold text-lg mb-3">{block.title}</h3>
                <ul className="space-y-2">
                  {block.items.map((item) => (
                    <li
                      key={item.slice(0, 40)}
                      className="flex gap-3 text-tech-muted-light leading-relaxed text-sm md:text-base"
                    >
                      <span className="text-emerald-400 shrink-0">·</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-tech-border bg-tech-darker">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h2 className="section-title mb-6">工作台流程</h2>
          <ol className="space-y-3">
            {GAME_STUDIO_FLOW.map((step, i) => (
              <li key={step} className="flex gap-3 text-tech-muted-light leading-relaxed">
                <span className="text-emerald-400 font-semibold shrink-0">{i + 1}.</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="screenshots" className="border-b border-tech-border scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <h2 className="section-title mb-3">产品截图</h2>
          <p className="text-tech-muted-light mb-10">官网与工作台界面。</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
            {GAME_STUDIO_SCREENSHOTS.map((shot) => (
              <figure
                key={shot.src}
                className="group rounded-xl overflow-hidden border border-tech-border bg-tech-card/40 hover:border-emerald-400/45 transition-all duration-300 hover:-translate-y-0.5"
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

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-500/10 via-transparent to-transparent pointer-events-none" />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20 text-center">
          <h2 className="section-title mb-4">选服下单，进度可跟</h2>
          <p className="text-tech-muted-light mb-8 leading-relaxed">
            电脑和手机都访问{" "}
            <a
              href={GAME_STUDIO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-300 hover:underline"
            >
              game.youyacao.com
            </a>
            。工作人员加入请通过官网「加入我们」或官方渠道联系。
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href={GAME_STUDIO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center min-h-[48px] px-8 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-white font-semibold transition-colors"
            >
              进入官网
            </a>
            <Link href="/products" className="btn-outline min-h-[48px] px-6">
              返回产品大全
            </Link>
            <Link
              href="/privacy/youyacao-game-studio"
              className="btn-outline min-h-[48px] px-6 border-tech-border text-tech-muted-light hover:border-emerald-400 hover:text-emerald-300 hover:bg-transparent"
            >
              隐私政策
            </Link>
            <Link
              href="/terms/youyacao-game-studio"
              className="btn-outline min-h-[48px] px-6 border-tech-border text-tech-muted-light hover:border-emerald-400 hover:text-emerald-300 hover:bg-transparent"
            >
              用户协议
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
