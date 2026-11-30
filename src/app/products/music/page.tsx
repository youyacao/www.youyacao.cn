import Link from "next/link";
import type { Metadata } from "next";
import {
  MUSIC_CREATE_FEATURES,
  MUSIC_FUN_URL,
  MUSIC_INDUSTRY_FEATURES,
  MUSIC_PLAZA_POINTS,
  MUSIC_RELEASE_DATE,
  MUSIC_SCREENSHOTS,
  MUSIC_VERSION,
  MUSIC_VISUAL_POINTS,
  MUSIC_WORKBENCH_URL,
} from "@/lib/music-platform";

export const metadata: Metadata = {
  title: `优雅草AI音乐平台 v${MUSIC_VERSION} - 优雅草软件大全`,
  description:
    "优雅草AI音乐平台 v3.0.0 产业大版：PC 端推进到音乐产业工作台。创作引擎（超自然处理、AI 母带等）+ 艺人/发行/版权产业服务；引导站 musicfun.youyacao.com，工作台 music.youyacao.com。",
};

export default function MusicPlatformPage() {
  const heroShot = MUSIC_SCREENSHOTS[0];

  return (
    <div className="min-h-screen">
      <section className="relative overflow-hidden border-b border-tech-border min-h-[72vh] flex flex-col justify-end">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
          style={{ backgroundImage: `url(${heroShot.src})` }}
          aria-hidden
        />
        <div className="absolute inset-0 bg-gradient-to-r from-tech-black via-tech-black/92 to-tech-black/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-tech-black via-tech-black/35 to-tech-black/40" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_70%_at_78%_30%,rgba(59,130,246,0.18),transparent)] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 lg:py-28 w-full">
          <nav className="text-sm text-tech-muted mb-8">
            <Link href="/" className="hover:text-blue-400 transition-colors">
              首页
            </Link>
            <span className="mx-2 opacity-50">/</span>
            <Link href="/products" className="hover:text-blue-400 transition-colors">
              产品大全
            </Link>
            <span className="mx-2 opacity-50">/</span>
            <span className="text-tech-muted-light">AI 音乐平台</span>
          </nav>

          <p className="text-blue-400 text-sm font-semibold tracking-wide mb-3">
            v{MUSIC_VERSION} · 产业大版 · {MUSIC_RELEASE_DATE}
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight max-w-3xl">
            优雅草 AI 音乐平台
          </h1>
          <p className="mt-5 text-lg md:text-xl text-tech-muted-light max-w-2xl leading-relaxed">
            本版把 PC 端从功能工具站推进到音乐产业工作台：视觉、导航、艺人 / 发行 /
            版权，以及处理队列和广场记录一起调整。先了解平台，再进入工作台创作与产业服务。
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={MUSIC_FUN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center min-h-[48px] px-8 rounded-lg bg-blue-500 hover:bg-blue-400 text-white font-semibold transition-colors shadow-lg shadow-blue-500/25"
            >
              打开平台介绍（引导站）
            </a>
            <a
              href={MUSIC_WORKBENCH_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center min-h-[48px] px-8 rounded-lg border-2 border-blue-400/70 text-blue-300 font-medium hover:bg-blue-500 hover:text-white hover:border-blue-500 transition-all"
            >
              进入产业工作台
            </a>
            <a
              href="#changelog"
              className="inline-flex items-center justify-center min-h-[48px] px-6 rounded-lg border border-tech-border text-tech-muted-light hover:border-blue-400/50 hover:text-blue-300 transition-colors"
            >
              查看 v3.0.0 改版
            </a>
          </div>

          <p className="mt-6 text-xs text-tech-muted">
            引导站 musicfun.youyacao.com · 工作台 music.youyacao.com · 成都市一颗优雅草科技有限公司
          </p>
        </div>
      </section>

      <section className="border-b border-tech-border bg-tech-darker/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { t: "产业工作台", d: "艺人 · 发行 · 版权一站汇总" },
            { t: "创作引擎", d: "超自然处理 · AI 母带等" },
            { t: "深色科技风", d: "对齐引导站视觉语言" },
            { t: "处理记录", d: "广场最近 100 条脱敏动态" },
          ].map((item) => (
            <div key={item.t} className="text-center md:text-left">
              <p className="text-white font-semibold">{item.t}</p>
              <p className="text-sm text-tech-muted mt-1">{item.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 双入口引导 */}
      <section id="enter" className="border-b border-tech-border scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <h2 className="section-title mb-3">下一步去哪里</h2>
          <p className="text-tech-muted-light mb-10 max-w-2xl">
            本站提供产品介绍；正式使用请进入引导站了解定位，或直接打开 PC 产业工作台。
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <a
              href={MUSIC_FUN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border border-tech-border bg-tech-card/40 p-8 hover:border-blue-400/50 transition-all hover:-translate-y-0.5"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-400 mb-2">
                引导站 · 平台介绍
              </p>
              <h3 className="text-2xl font-bold text-white group-hover:text-blue-300 transition-colors mb-3">
                musicfun.youyacao.com
              </h3>
              <p className="text-tech-muted-light text-sm leading-relaxed mb-4">
                黑底细边框科技风落地页，快速了解优雅草 AI 音乐平台定位与能力概览。工作台顶栏「平台介绍」亦新窗口打开此站。
              </p>
              <span className="text-blue-400 text-sm font-medium">打开引导站 →</span>
            </a>
            <a
              href={MUSIC_WORKBENCH_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border border-blue-500/35 bg-blue-500/10 p-8 hover:border-blue-400/70 transition-all hover:-translate-y-0.5"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-300 mb-2">
                PC 工作台 · 正式使用
              </p>
              <h3 className="text-2xl font-bold text-white group-hover:text-blue-200 transition-colors mb-3">
                music.youyacao.com
              </h3>
              <p className="text-tech-muted-light text-sm leading-relaxed mb-4">
                登录后使用创作引擎与产业服务：艺人档案、发行申请、版权代办、AI 母带、超自然处理与音乐处理记录广场。
              </p>
              <span className="text-blue-300 text-sm font-medium">进入工作台 →</span>
            </a>
          </div>
        </div>
      </section>

      <section id="changelog" className="border-b border-tech-border bg-tech-darker scroll-mt-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <h2 className="section-title mb-3">
            v{MUSIC_VERSION} — {MUSIC_RELEASE_DATE} · 产业大版
          </h2>
          <p className="text-tech-muted-light leading-relaxed mb-10">
            本版把 PC 端从功能工具站推进到音乐产业工作台：视觉、导航、艺人 / 发行 /
            版权，以及处理队列和广场记录一起调整。页脚、project.php、落地页 musicfun
            文案已同步为 v{MUSIC_VERSION}。
          </p>

          <h3 className="text-white font-semibold text-lg mb-4">视觉与导航</h3>
          <ul className="space-y-3 mb-10">
            {MUSIC_VISUAL_POINTS.map((item) => (
              <li key={item.slice(0, 28)} className="flex gap-3 text-tech-muted-light leading-relaxed">
                <span className="text-blue-400 shrink-0">·</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="industry" className="border-b border-tech-border scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <h2 className="section-title mb-3">产业服务（PC）</h2>
          <p className="text-tech-muted-light mb-10 max-w-2xl">
            从产业中枢进入艺人、发行与版权流程；发行对接主流平台说明，版权代办按灵谱计费。
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {MUSIC_INDUSTRY_FEATURES.map((item) => (
              <div
                key={item.path}
                className="rounded-xl border border-tech-border bg-tech-card/40 p-6 hover:border-blue-400/40 transition-colors"
              >
                <p className="text-xs text-blue-400/90 font-mono mb-2">{item.path}</p>
                <h3 className="text-white font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-tech-muted-light text-sm leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="create" className="border-b border-tech-border bg-tech-darker scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <h2 className="section-title mb-3">创作能力</h2>
          <p className="text-tech-muted-light mb-10 max-w-2xl">
            队列与进度链路升级，新增 AI 母带；创作引擎覆盖检测、优化到生成与推广。
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {MUSIC_CREATE_FEATURES.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-tech-border bg-tech-card/30 p-6"
              >
                <h3 className="text-white font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-tech-muted-light text-sm leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="plaza" className="border-b border-tech-border scroll-mt-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <h2 className="section-title mb-3">音乐广场 · 处理记录</h2>
          <ul className="space-y-3 mb-8">
            {MUSIC_PLAZA_POINTS.map((item) => (
              <li key={item.slice(0, 28)} className="flex gap-3 text-tech-muted-light leading-relaxed">
                <span className="text-blue-400 shrink-0">·</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="text-sm text-tech-muted rounded-xl border border-tech-border bg-tech-card/30 px-5 py-4 font-mono leading-relaxed">
            GET /api/musicGeneration/plaza?type=process_records&amp;limit=100（免登录）
          </p>
        </div>
      </section>

      <section id="screenshots" className="border-b border-tech-border bg-tech-darker scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <h2 className="section-title mb-3">产品截图</h2>
          <p className="text-tech-muted-light mb-10">v{MUSIC_VERSION} 产业工作台与创作界面。</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
            {MUSIC_SCREENSHOTS.map((shot) => (
              <figure
                key={shot.src}
                className="group rounded-xl overflow-hidden border border-tech-border bg-tech-card/40 hover:border-blue-400/45 transition-all duration-300 hover:-translate-y-0.5"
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
        <div className="absolute inset-0 bg-gradient-to-b from-blue-500/10 via-transparent to-transparent pointer-events-none" />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20 text-center">
          <h2 className="section-title mb-4">开始使用</h2>
          <p className="text-tech-muted-light mb-8 leading-relaxed">
            先看引导站了解平台，再进入工作台完成创作与产业服务。
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href={MUSIC_FUN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center min-h-[48px] px-8 rounded-lg bg-blue-500 hover:bg-blue-400 text-white font-semibold transition-colors"
            >
              平台介绍
            </a>
            <a
              href={MUSIC_WORKBENCH_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center min-h-[48px] px-8 rounded-lg border-2 border-blue-400/70 text-blue-300 font-medium hover:bg-blue-500 hover:text-white transition-all"
            >
              进入工作台
            </a>
            <Link
              href="/privacy/supernatural-music"
              className="inline-flex items-center justify-center min-h-[48px] px-6 rounded-lg border border-tech-border text-tech-muted-light hover:border-blue-400/50 hover:text-blue-300 transition-colors"
            >
              隐私政策
            </Link>
            <Link
              href="/terms/supernatural-music"
              className="inline-flex items-center justify-center min-h-[48px] px-6 rounded-lg border border-tech-border text-tech-muted-light hover:border-blue-400/50 hover:text-blue-300 transition-colors"
            >
              用户协议
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
