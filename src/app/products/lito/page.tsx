import Link from "next/link";
import type { Metadata } from "next";
import {
  LITO_BOUNDARIES,
  LITO_CAPABILITIES,
  LITO_COMPARE_ROWS,
  LITO_DOWNLOAD_BAIDU_PWD,
  LITO_DOWNLOADS,
  LITO_PROMISES,
  LITO_RELEASE_DATE,
  LITO_SCREENSHOTS,
  LITO_SETUP_FILENAME,
  LITO_SHORTCUTS,
  LITO_VERSION,
} from "@/lib/lito";

export const metadata: Metadata = {
  title: `优雅草 Lito v${LITO_VERSION} - 优雅草软件大全`,
  description:
    `优雅草 Lito v${LITO_VERSION}：纯本地、无广告、打开即用的轻量 Word / Excel / PPT。不联网、不上传、不登录。提供蓝奏云与百度网盘官方下载，已开源可审阅。`,
};

export default function LitoPage() {
  const heroShot = LITO_SCREENSHOTS[0];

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
            <span className="text-tech-muted-light">Lito</span>
          </nav>

          <p className="text-accent text-sm font-semibold tracking-wide mb-3">
            Windows · Word / Excel / PPT · 纯本地 · 无广告 · v{LITO_VERSION}
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight max-w-3xl">
            优雅草 Lito
          </h1>
          <p className="mt-5 text-lg md:text-xl text-tech-muted-light max-w-2xl leading-relaxed">
            纯本地、打开即用的轻量办公三件套。没有云，没有广告，没有账号。文件只留在你自己的电脑上。
          </p>

          <div className="mt-8 flex flex-col sm:flex-row flex-wrap gap-3">
            {LITO_DOWNLOADS.map((item) => (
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
                  {item.label}下载 v{LITO_VERSION}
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
              这版能做什么
            </a>
          </div>

          <p className="mt-6 text-xs text-tech-muted leading-relaxed max-w-2xl">
            安装包 {LITO_SETUP_FILENAME} · {LITO_RELEASE_DATE} 开源发布 ·
            成都市一颗优雅草科技有限公司 · 未做代码签名，Windows 可能提示「未知发布者」，请核对官方渠道后再继续
          </p>
        </div>
      </section>

      <section className="border-b border-tech-border bg-tech-darker/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {LITO_PROMISES.map((item) => (
            <div key={item.title} className="text-center sm:text-left">
              <p className="text-white font-semibold">{item.title}</p>
              <p className="text-sm text-tech-muted mt-1">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 双下载通道强调 */}
      <section id="download" className="border-b border-tech-border scroll-mt-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h2 className="section-title mb-3">官方下载</h2>
          <p className="text-tech-muted-light mb-8 leading-relaxed">
            请认准成都市一颗优雅草科技有限公司发布的{" "}
            <strong className="text-white font-medium">{LITO_SETUP_FILENAME}</strong>
            。提供蓝奏云与百度网盘两个渠道，内容相同。
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <a
              href={LITO_DOWNLOADS[0].href}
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
                {LITO_DOWNLOADS[0].href}
              </p>
              <span className="text-accent text-sm font-medium">前往蓝奏云 →</span>
            </a>
            <a
              href={LITO_DOWNLOADS[1].href}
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
                文件：{LITO_SETUP_FILENAME}
              </p>
              <p className="text-sm text-tech-muted-light mb-1 break-all">
                {LITO_DOWNLOADS[1].href}
              </p>
              <p className="text-sm text-accent mb-4">
                提取码：<strong className="tracking-widest">{LITO_DOWNLOAD_BAIDU_PWD}</strong>
              </p>
              <span className="text-accent text-sm font-medium">前往百度网盘 →</span>
            </a>
          </div>
          <p className="text-xs text-tech-muted mt-6 leading-relaxed">
            本产品不联网、不上传文件，也没有广告、账号和推广组件。未签名只说明 Windows
            还不能用证书核对发布者，不表示程序有毒。请核对下载来源后再安装。
          </p>
        </div>
      </section>

      <section className="border-b border-tech-border bg-tech-darker">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h2 className="section-title mb-6">开源，请大家自己看有没有毒</h2>
          <div className="space-y-4 text-tech-muted-light leading-relaxed">
            <p>
              2026 年 12 月 10 日，优雅草 Lito 直接开源，源码公开，谁都可以逐行查看。有没有病毒，不由某一家公司下结论，由看过代码的人自己说。欢迎把看到的问题指出来。
            </p>
            <p>
              已经有公司把本产品提示成病毒。没有代码证据就把竞争对手标成病毒，使用户无法正常安装，这是不正当竞争。代码已经公开，这件事可以让所有人核对。
            </p>
            <p>
              本产品也会陆续登录应用商店。在那之前，请认准官方仓库与成都市一颗优雅草科技有限公司发布的{" "}
              {LITO_SETUP_FILENAME}。
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-tech-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h2 className="section-title mb-6">和常见套件比一比</h2>
          <div className="overflow-x-auto rounded-xl border border-tech-border">
            <table className="w-full text-left text-sm min-w-[480px]">
              <thead>
                <tr className="bg-tech-card border-b border-tech-border">
                  <th className="px-4 py-3 font-semibold text-white w-24" />
                  <th className="px-4 py-3 font-semibold text-tech-muted-light">Office</th>
                  <th className="px-4 py-3 font-semibold text-tech-muted-light">WPS</th>
                  <th className="px-4 py-3 font-semibold text-accent">优雅草 Lito</th>
                </tr>
              </thead>
              <tbody>
                {LITO_COMPARE_ROWS.map((row, i) => (
                  <tr
                    key={row.feature}
                    className={
                      i % 2 === 0
                        ? "bg-tech-black/40 border-b border-tech-border/60"
                        : "bg-tech-card/30 border-b border-tech-border/60"
                    }
                  >
                    <td className="px-4 py-3 text-white font-medium">{row.feature}</td>
                    <td className="px-4 py-3 text-tech-muted-light">{row.office}</td>
                    <td className="px-4 py-3 text-tech-muted-light">{row.wps}</td>
                    <td className="px-4 py-3 text-accent font-semibold">{row.lito}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section id="features" className="border-b border-tech-border bg-tech-darker scroll-mt-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <h2 className="section-title mb-3">这版能做什么</h2>
          <p className="text-tech-muted-light mb-10">
            Word、Excel、PPT 都可以用 Ctrl+F 查找、Ctrl+H 替换；设置里可改快捷键，也可把缓存换到其他磁盘。
          </p>
          <div className="space-y-8">
            {LITO_CAPABILITIES.map((block) => (
              <div key={block.title}>
                <h3 className="text-white font-semibold text-lg mb-3">{block.title}</h3>
                <ul className="space-y-2">
                  {block.items.map((item) => (
                    <li
                      key={item.slice(0, 36)}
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
          <h2 className="section-title mb-6">开始使用</h2>
          <ul className="space-y-3 text-tech-muted-light leading-relaxed mb-8">
            <li className="flex gap-2">
              <span className="text-accent shrink-0">·</span>
              <span>
                双击安装包后先看到公司与官网说明，再选「默认安装」或「自定义安装」。
              </span>
            </li>
            <li className="flex gap-2">
              <span className="text-accent shrink-0">·</span>
              <span>
                安装完成可勾选：关联格式、右键「用优雅草 Lito 打开」、桌面快捷方式、立即运行。
              </span>
            </li>
            <li className="flex gap-2">
              <span className="text-accent shrink-0">·</span>
              <span>
                首页可新建或打开文件；已打开一份时再打开另一份会新开窗口。也可一次拖进多个文件分别打开。
              </span>
            </li>
            <li className="flex gap-2">
              <span className="text-accent shrink-0">·</span>
              <span>
                编辑过程不上传文件，也没有更新程序或推广组件。
              </span>
            </li>
          </ul>
          <h3 className="text-white font-semibold mb-3">常用快捷键</h3>
          <div className="overflow-x-auto rounded-xl border border-tech-border">
            <table className="w-full text-left text-sm min-w-[360px]">
              <thead>
                <tr className="bg-tech-card border-b border-tech-border">
                  <th className="px-4 py-3 font-semibold text-white">操作</th>
                  <th className="px-4 py-3 font-semibold text-white">快捷键</th>
                </tr>
              </thead>
              <tbody>
                {LITO_SHORTCUTS.map((row, i) => (
                  <tr
                    key={row.action}
                    className={
                      i % 2 === 0
                        ? "bg-tech-black/40 border-b border-tech-border/60"
                        : "bg-tech-card/30 border-b border-tech-border/60"
                    }
                  >
                    <td className="px-4 py-3 text-tech-muted-light">{row.action}</td>
                    <td className="px-4 py-3 font-mono text-accent">{row.keys}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="border-b border-tech-border bg-tech-darker">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h2 className="section-title mb-6">这版先不做</h2>
          <ul className="space-y-3">
            {LITO_BOUNDARIES.map((item) => (
              <li key={item.slice(0, 28)} className="flex gap-3 text-tech-muted-light leading-relaxed">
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
          <p className="text-tech-muted-light mb-10">v{LITO_VERSION} 首页与编辑界面。</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
            {LITO_SCREENSHOTS.map((shot) => (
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
          <h2 className="section-title mb-4">文件只留在你自己的电脑上</h2>
          <p className="text-tech-muted-light mb-8 leading-relaxed">
            蓝奏云或百度网盘任选其一下载 {LITO_SETUP_FILENAME}。百度网盘提取码{" "}
            <strong className="text-white tracking-widest">{LITO_DOWNLOAD_BAIDU_PWD}</strong>。
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {LITO_DOWNLOADS.map((item) => (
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
              href="/privacy/youyacao-lito"
              className="btn-outline min-h-[48px] px-6 border-tech-border text-tech-muted-light hover:border-accent hover:text-accent hover:bg-transparent"
            >
              隐私政策
            </Link>
            <Link
              href="/terms/youyacao-lito"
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
