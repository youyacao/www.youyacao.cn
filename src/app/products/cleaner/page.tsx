import Link from "next/link";
import type { Metadata } from "next";
import {
  CLEANER_CAPABILITIES,
  CLEANER_DOWNLOAD_BAIDU_PWD,
  CLEANER_DOWNLOADS,
  CLEANER_FIRST_RELEASE_DATE,
  CLEANER_NOTES,
  CLEANER_PROMISES,
  CLEANER_RELEASE_DATE,
  CLEANER_SCREENSHOTS,
  CLEANER_SETUP_FILENAME,
  CLEANER_SOURCE_REPOS,
  CLEANER_VERSION,
  CLEANER_VERSION_HISTORY,
} from "@/lib/cleaner";

export const metadata: Metadata = {
  title: `优雅草清理器 v${CLEANER_VERSION} - 优雅草软件大全`,
  description:
    `优雅草清理器 v${CLEANER_VERSION}：小巧开源的 Windows 清理工具。浏览器缓存清理含搜狗、软件清理与插件清理分开、大文件扫描可自定义目录、C 盘专清与 DeepSeek 智能分析 / 联网分析。提供蓝奏云与百度网盘官方下载。`,
};

export default function CleanerPage() {
  const heroShot = CLEANER_SCREENSHOTS[0];

  return (
    <div className="min-h-screen">
      <section className="relative overflow-hidden border-b border-tech-border min-h-[70vh] flex flex-col justify-end">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
          style={{ backgroundImage: `url(${heroShot.src})` }}
          aria-hidden
        />
        <div className="absolute inset-0 bg-gradient-to-r from-tech-black via-tech-black/92 to-tech-black/55" />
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
            <span className="text-tech-muted-light">清理器</span>
          </nav>

          <p className="text-accent text-sm font-semibold tracking-wide mb-3">
            Windows · 缓存 / 软件 / 插件 / 大文件 / C 盘专清 · 开源 · v{CLEANER_VERSION}
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight max-w-3xl">
            优雅草清理器
          </h1>
          <p className="mt-5 text-lg md:text-xl text-tech-muted-light max-w-2xl leading-relaxed">
            小巧、独立、开源的 Windows PC 清理工具。干净可控、不折腾——尤其适合开发者、测试同学，以及希望自己掌控清理范围的用户。
          </p>

          <div className="mt-8 flex flex-col sm:flex-row flex-wrap gap-3">
            {CLEANER_DOWNLOADS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className={
                  item.id === "lanzou"
                    ? "btn-primary min-h-[48px] px-8 text-base shadow-lg shadow-accent/20 inline-flex flex-col sm:flex-row sm:items-center gap-0.5 sm:gap-2"
                    : "btn-outline min-h-[48px] px-8 inline-flex flex-col sm:flex-row sm:items-center gap-0.5 sm:gap-2"
                }
              >
                <span>
                  {item.label}下载 v{CLEANER_VERSION}
                </span>
                <span
                  className={
                    item.id === "lanzou"
                      ? "text-xs font-normal opacity-80"
                      : "text-xs font-normal text-tech-muted"
                  }
                >
                  {item.note}
                </span>
              </a>
            ))}
            <a href="#features" className="btn-outline min-h-[48px] px-6">
              功能一览
            </a>
          </div>

          <p className="mt-6 text-xs text-tech-muted leading-relaxed max-w-2xl">
            安装包 {CLEANER_SETUP_FILENAME} · {CLEANER_RELEASE_DATE} ·
            成都市一颗优雅草科技有限公司 · 技术总监 卓伊凡
          </p>
        </div>
      </section>

      <section className="border-b border-tech-border bg-tech-darker/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {CLEANER_PROMISES.map((item) => (
            <div key={item.title} className="text-center sm:text-left">
              <p className="text-white font-semibold">{item.title}</p>
              <p className="text-sm text-tech-muted mt-1">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="download" className="border-b border-tech-border scroll-mt-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h2 className="section-title mb-3">官方下载</h2>
          <p className="text-tech-muted-light mb-8 leading-relaxed">
            请认准成都市一颗优雅草科技有限公司发布的{" "}
            <strong className="text-white font-medium">{CLEANER_SETUP_FILENAME}</strong>
            。提供蓝奏云与百度网盘两个渠道，内容相同。
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <a
              href={CLEANER_DOWNLOADS[0].href}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl border border-accent/40 bg-accent/10 p-6 hover:border-accent transition-colors group"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-accent mb-2">
                渠道一
              </p>
              <h3 className="text-xl font-bold text-white group-hover:text-accent transition-colors mb-2">
                蓝奏云
              </h3>
              <p className="text-sm text-tech-muted-light mb-4 break-all">
                {CLEANER_DOWNLOADS[0].href}
              </p>
              <span className="text-accent text-sm font-medium">前往蓝奏云 →</span>
            </a>
            <a
              href={CLEANER_DOWNLOADS[1].href}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl border border-tech-border bg-tech-card/40 p-6 hover:border-accent/50 transition-colors group"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-tech-muted mb-2">
                渠道二
              </p>
              <h3 className="text-xl font-bold text-white group-hover:text-accent transition-colors mb-2">
                百度网盘
              </h3>
              <p className="text-sm text-tech-muted-light mb-1">
                文件：{CLEANER_SETUP_FILENAME}
              </p>
              <p className="text-sm text-tech-muted-light mb-1 break-all">
                {CLEANER_DOWNLOADS[1].href}
              </p>
              <p className="text-sm text-accent mb-4">
                提取码：
                <strong className="tracking-widest">{CLEANER_DOWNLOAD_BAIDU_PWD}</strong>
              </p>
              <span className="text-accent text-sm font-medium">前往百度网盘 →</span>
            </a>
          </div>
        </div>
      </section>

      <section className="border-b border-tech-border bg-tech-darker">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h2 className="section-title mb-6">为什么做这个工具</h2>
          <div className="space-y-4 text-tech-muted-light leading-relaxed">
            <p>
              浏览器缓存经常悄悄吃掉大量磁盘空间。作为程序员，既要节约电脑空间，又经常做软件测试；开发工作者基本也不装杀毒软件。市面上很难找到一款独立、小巧、好用的浏览器缓存清理软件，以及靠谱的无用插件清理工具。
            </p>
            <p>
              因此优雅草清理器应运而生：{CLEANER_FIRST_RELEASE_DATE} 首发 v1.0.0，当前版本
              v{CLEANER_VERSION}（{CLEANER_RELEASE_DATE}）。完全开源、开源共建——既方便自己，也方便他人。
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            {CLEANER_SOURCE_REPOS.map((repo) => (
              <a
                key={repo.id}
                href={repo.href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline min-h-[44px] px-5 text-sm"
              >
                开源仓库 · {repo.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-tech-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h2 className="section-title mb-6">版本信息</h2>
          <div className="overflow-x-auto rounded-xl border border-tech-border">
            <table className="w-full text-left text-sm min-w-[420px]">
              <thead>
                <tr className="bg-tech-card border-b border-tech-border">
                  <th className="px-4 py-3 font-semibold text-white">版本</th>
                  <th className="px-4 py-3 font-semibold text-white">日期</th>
                  <th className="px-4 py-3 font-semibold text-white">说明</th>
                </tr>
              </thead>
              <tbody>
                {CLEANER_VERSION_HISTORY.map((row, i) => (
                  <tr
                    key={row.version}
                    className={
                      i % 2 === 0
                        ? "bg-tech-black/40 border-b border-tech-border/60"
                        : "bg-tech-card/30 border-b border-tech-border/60"
                    }
                  >
                    <td
                      className={`px-4 py-3 font-medium ${
                        row.current ? "text-accent" : "text-white"
                      }`}
                    >
                      {row.version}
                      {row.current ? "（当前）" : ""}
                    </td>
                    <td className="px-4 py-3 text-tech-muted-light">{row.date}</td>
                    <td className="px-4 py-3 text-tech-muted-light">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section id="features" className="border-b border-tech-border bg-tech-darker scroll-mt-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <h2 className="section-title mb-3">功能概览</h2>
          <p className="text-tech-muted-light mb-10">
            不是大而全的全家桶杀毒套件，而是聚焦缓存、冗余与磁盘空间的专业清理工具。v
            {CLEANER_VERSION} 将软件清理与插件清理分开，并加入联网分析、搜狗浏览器缓存、名称编码修复和大文件自定义扫描目录。
          </p>
          <div className="space-y-8">
            {CLEANER_CAPABILITIES.map((block) => (
              <div key={block.title}>
                <h3 className="text-white font-semibold text-lg mb-3">{block.title}</h3>
                <ul className="space-y-2">
                  {block.items.map((item) => (
                    <li
                      key={item.slice(0, 40)}
                      className="flex gap-3 text-tech-muted-light leading-relaxed text-sm md:text-base"
                    >
                      <span className="text-accent shrink-0">·</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-tech-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h2 className="section-title mb-6">使用注意</h2>
          <ul className="space-y-3">
            {CLEANER_NOTES.map((item) => (
              <li
                key={item.slice(0, 24)}
                className="flex gap-3 text-tech-muted-light leading-relaxed"
              >
                <span className="text-accent shrink-0">·</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="screenshots" className="border-b border-tech-border scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <h2 className="section-title mb-3">产品截图</h2>
          <p className="text-tech-muted-light mb-10">
            v{CLEANER_VERSION} 界面，含软件清理、插件清理、搜狗缓存、C 盘专清与智能分析相关页面。
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
            {CLEANER_SCREENSHOTS.map((shot) => (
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

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-accent/10 via-transparent to-transparent pointer-events-none" />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20 text-center">
          <h2 className="section-title mb-4">干净、可控、不折腾</h2>
          <p className="text-tech-muted-light mb-8 leading-relaxed">
            蓝奏云或百度网盘任选其一下载 {CLEANER_SETUP_FILENAME}。百度网盘提取码{" "}
            <strong className="text-white tracking-widest">{CLEANER_DOWNLOAD_BAIDU_PWD}</strong>。
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {CLEANER_DOWNLOADS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className={
                  item.id === "lanzou"
                    ? "btn-primary min-h-[48px] px-8"
                    : "btn-outline min-h-[48px] px-8"
                }
              >
                {item.label}下载
              </a>
            ))}
            <Link href="/products" className="btn-outline min-h-[48px] px-6">
              返回产品大全
            </Link>
            <Link
              href="/privacy/youyacao-cleaner"
              className="btn-outline min-h-[48px] px-6 border-tech-border text-tech-muted-light hover:border-accent hover:text-accent hover:bg-transparent"
            >
              隐私政策
            </Link>
            <Link
              href="/terms/youyacao-cleaner"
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
