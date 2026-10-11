import Link from "next/link";
import type { Metadata } from "next";
import { YOUYACAO_VIEWER_DOWNLOAD_URL } from "@/lib/site-constants";
import {
  PICTURE_VIEWER_CHANGELOG,
  PICTURE_VIEWER_FAQ,
  PICTURE_VIEWER_FEATURES,
  PICTURE_VIEWER_SCREENSHOTS,
  PICTURE_VIEWER_VERSION,
} from "@/lib/picture-viewer";

export const metadata: Metadata = {
  title: `优雅草看图软件 v${PICTURE_VIEWER_VERSION} - 优雅草软件大全`,
  description:
    "优雅草看图软件：Windows 本地免费看图，无广告无捆绑。支持 PNG/JPG/GIF/WebP/PDF 等，旋转裁剪水印压缩批量处理与打印。由成都市一颗优雅草科技有限公司 · 卓伊凡主导研发。",
};

export default function PictureViewerPage() {
  const heroShot = PICTURE_VIEWER_SCREENSHOTS[0];

  return (
    <div className="min-h-screen">
      {/* Hero：品牌 + 一句话 + CTA + 主视觉 */}
      <section className="relative overflow-hidden border-b border-tech-border">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
          style={{ backgroundImage: `url(${heroShot.src})` }}
          aria-hidden
        />
        <div className="absolute inset-0 bg-gradient-to-r from-tech-black via-tech-black/92 to-tech-black/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-tech-black via-transparent to-tech-black/40" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_70%_40%,rgba(34,211,238,0.12),transparent)] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 lg:py-28">
          <nav className="text-sm text-tech-muted mb-8">
            <Link href="/" className="hover:text-accent transition-colors">
              首页
            </Link>
            <span className="mx-2 opacity-50">/</span>
            <Link href="/products" className="hover:text-accent transition-colors">
              产品大全
            </Link>
            <span className="mx-2 opacity-50">/</span>
            <span className="text-tech-muted-light">看图软件</span>
          </nav>

          <p className="text-accent text-sm font-semibold tracking-wide mb-3 animate-[fadeUp_0.6s_ease-out]">
            Windows · 本地看图 · 不含广告 · 免费
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight max-w-3xl animate-[fadeUp_0.7s_ease-out]">
            优雅草看图软件
            <span className="block mt-2 text-2xl md:text-3xl font-semibold text-accent/90">
              v{PICTURE_VIEWER_VERSION}
            </span>
          </h1>
          <p className="mt-5 text-lg md:text-xl text-tech-muted-light max-w-2xl leading-relaxed animate-[fadeUp_0.8s_ease-out]">
            一款面向 Windows 桌面的本地看图工具，简洁、无广告、无多余捆绑。由成都市一颗优雅草科技有限公司出品，
            <strong className="text-white font-medium">卓伊凡</strong>主导研发。
          </p>

          <div className="mt-8 flex flex-wrap gap-3 animate-[fadeUp_0.9s_ease-out]">
            <a
              href={YOUYACAO_VIEWER_DOWNLOAD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary min-h-[48px] px-8 text-base shadow-lg shadow-accent/20 hover:shadow-accent/35 transition-shadow"
            >
              下载 v{PICTURE_VIEWER_VERSION} 安装包
            </a>
            <a
              href="#features"
              className="btn-outline min-h-[48px] px-6"
            >
              功能概览
            </a>
            <Link href="/privacy/youyacao-picture-viewer" className="btn-outline min-h-[48px] px-6 border-tech-border text-tech-muted-light hover:border-accent hover:text-accent hover:bg-transparent">
              隐私政策
            </Link>
          </div>

          <p className="mt-6 text-xs text-tech-muted animate-[fadeUp_1s_ease-out]">
            开发商：成都市一颗优雅草科技有限公司 · 官方渠道下载，谨防仿冒
          </p>
        </div>
      </section>

      {/* 信任要点 */}
      <section className="border-b border-tech-border bg-tech-darker/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { t: "不含广告", d: "不静默安装无关组件" },
            { t: "可安装可卸载", d: "NSIS 安装包 · 控制面板可卸" },
            { t: "格式关联", d: "安装时可关联图片 / PDF" },
            { t: "本地处理", d: "不上传相册 · 无强制账号" },
          ].map((item) => (
            <div key={item.t} className="text-center md:text-left">
              <p className="text-white font-semibold">{item.t}</p>
              <p className="text-sm text-tech-muted mt-1">{item.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 研发背景 */}
      <section className="border-b border-tech-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <h2 className="section-title mb-6">研发背景</h2>
          <p className="text-tech-muted-light text-base md:text-lg leading-relaxed">
            卓伊凡在最近使用看图软件中，总是发现有无数的广告，然后想用某看图软件觉得好用但是发现它不能独立安装，不满足使用，现在很多软件广告实在太多了，烦的要命，耽误我的时间，我的时间就是金钱，因此卓伊凡开发了这款免费的看图软件，有安装包，自动关联图片格式默认打开，可安装，可卸载。
          </p>
        </div>
      </section>

      {/* 功能概览 */}
      <section id="features" className="border-b border-tech-border bg-tech-darker scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <h2 className="section-title mb-3">功能概览</h2>
          <p className="text-tech-muted-light mb-10 max-w-2xl">
            本软件不包含广告、不静默安装无关组件；卸载时默认不删除与您个人数据相关的额外目录（当前版本以本地看图为主）。
          </p>
          <div className="overflow-x-auto rounded-xl border border-tech-border">
            <table className="w-full text-left text-sm min-w-[520px]">
              <thead>
                <tr className="bg-tech-card border-b border-tech-border">
                  <th className="px-5 py-3.5 font-semibold text-white w-36">能力</th>
                  <th className="px-5 py-3.5 font-semibold text-white">说明</th>
                </tr>
              </thead>
              <tbody>
                {PICTURE_VIEWER_FEATURES.map((row, i) => (
                  <tr
                    key={row.capability}
                    className={
                      i % 2 === 0
                        ? "bg-tech-black/40 border-b border-tech-border/60"
                        : "bg-tech-card/30 border-b border-tech-border/60"
                    }
                  >
                    <td className="px-5 py-3.5 text-accent font-medium whitespace-nowrap">
                      {row.capability}
                    </td>
                    <td className="px-5 py-3.5 text-tech-muted-light leading-relaxed">
                      {row.detail}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 产品截图 */}
      <section id="screenshots" className="border-b border-tech-border scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <h2 className="section-title mb-3">产品截图</h2>
          <p className="text-tech-muted-light mb-10">真实界面，本地看图与编辑能力一览。</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
            {PICTURE_VIEWER_SCREENSHOTS.map((shot, index) => (
              <figure
                key={shot.src}
                className="group rounded-xl overflow-hidden border border-tech-border bg-tech-card/40 hover:border-accent/45 transition-all duration-300 hover:-translate-y-0.5"
                style={{ animationDelay: `${index * 40}ms` }}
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

      {/* 更新日志 */}
      <section id="changelog" className="border-b border-tech-border bg-tech-darker scroll-mt-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <h2 className="section-title mb-3">更新日志</h2>
          <p className="text-tech-muted-light mb-10">
            完整记录亦见项目仓库 CHANGELOG；以下摘自产品说明。
          </p>
          <ol className="relative border-l border-tech-border pl-6 space-y-10">
            {PICTURE_VIEWER_CHANGELOG.map((entry) => (
              <li key={entry.version} className="relative">
                <span className="absolute -left-[1.9rem] top-1.5 w-3 h-3 rounded-full bg-accent ring-4 ring-tech-darker" />
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-3">
                  <h3 className="text-lg font-semibold text-white">{entry.version}</h3>
                  <span className="text-sm text-tech-muted">{entry.date}</span>
                </div>
                <ul className="space-y-2 text-tech-muted-light text-sm md:text-base">
                  {entry.items.map((item) => (
                    <li key={item.slice(0, 48)} className="flex gap-2 leading-relaxed">
                      <span className="text-accent shrink-0">·</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 技术栈 */}
      <section className="border-b border-tech-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h2 className="section-title mb-6">技术栈</h2>
          <ul className="space-y-3 text-tech-muted-light">
            <li className="flex gap-2">
              <span className="text-accent">·</span>
              <span>
                <strong className="text-white font-medium">Electron</strong> + HTML / CSS / 原生
                JavaScript
              </span>
            </li>
            <li className="flex gap-2">
              <span className="text-accent">·</span>
              <span>
                打包：<strong className="text-white font-medium">electron-builder</strong>
                （Windows NSIS 安装包）
              </span>
            </li>
            <li className="flex gap-2">
              <span className="text-accent">·</span>
              <span>运行环境：Windows x64；开发建议 Node.js LTS（20.x / 22.x）</span>
            </li>
          </ul>
        </div>
      </section>

      {/* 安装与默认打开 */}
      <section className="border-b border-tech-border bg-tech-darker">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h2 className="section-title mb-6">安装与默认打开</h2>
          <ul className="space-y-3 text-tech-muted-light leading-relaxed">
            <li className="flex gap-2">
              <span className="text-accent shrink-0">·</span>
              <span>
                下载安装包后按向导安装；安装后可在「设置 → 应用」中卸载，或通过开始菜单卸载项卸载。
              </span>
            </li>
            <li className="flex gap-2">
              <span className="text-accent shrink-0">·</span>
              <span>
                默认看图程序：请在「设置 → 应用 → 默认应用」中为各图片格式选择「优雅草看图软件」，或通过右键「打开方式」选择并勾选「始终使用此应用」。
              </span>
            </li>
            <li className="flex gap-2">
              <span className="text-accent shrink-0">·</span>
              <span>安装时可选择关联常见图片 / PDF 格式；控制面板发布者显示为成都市一颗优雅草科技有限公司。</span>
            </li>
          </ul>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-b border-tech-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h2 className="section-title mb-8">常见问题</h2>
          <div className="space-y-6">
            {PICTURE_VIEWER_FAQ.map((item) => (
              <div key={item.q}>
                <h3 className="text-white font-semibold mb-2">Q：{item.q}</h3>
                <p className="text-tech-muted-light leading-relaxed">A：{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 标识与版权 + CTA */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-accent/10 via-transparent to-transparent pointer-events-none" />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20 text-center">
          <h2 className="section-title mb-4">标识与版权</h2>
          <ul className="text-tech-muted-light text-sm md:text-base space-y-2 mb-10 text-left md:text-center max-w-xl mx-auto">
            <li>产品名称：优雅草看图软件</li>
            <li>开发商：成都市一颗优雅草科技有限公司</li>
            <li>研发：一颗优雅草科技卓伊凡主导研发</li>
            <li>官网与大全：https://www.youyacao.cn</li>
            <li>许可：MIT（以产品仓库 package.json 为准，可按团队策略调整）</li>
          </ul>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href={YOUYACAO_VIEWER_DOWNLOAD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary min-h-[48px] px-10"
            >
              立即下载 v{PICTURE_VIEWER_VERSION}
            </a>
            <Link href="/products" className="btn-outline min-h-[48px] px-6">
              返回产品大全
            </Link>
            <Link
              href="/terms/youyacao-picture-viewer"
              className="btn-outline min-h-[48px] px-6 border-tech-border text-tech-muted-light hover:border-accent hover:text-accent hover:bg-transparent"
            >
              用户协议
            </Link>
          </div>
        </div>
      </section>

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
