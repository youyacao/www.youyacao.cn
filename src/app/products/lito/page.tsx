import Link from "next/link";
import type { Metadata } from "next";
import {
  LITO_BOUNDARIES,
  LITO_CAPABILITIES,
  LITO_DOWNLOAD_URL,
  LITO_PROMISES,
  LITO_RELEASE_DATE,
  LITO_SCREENSHOTS,
  LITO_VERSION,
  LITO_VERSION_TABLE,
} from "@/lib/lito";

export const metadata: Metadata = {
  title: `优雅草 Lito v${LITO_VERSION} - 优雅草软件大全`,
  description:
    "优雅草 Lito：Windows 轻量办公软件，支持 Word / Excel / PPT。本地打开编辑保存，不登录、不上传、无广告。当前下载 v0.1.3。",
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
            Windows · Word / Excel / PPT · 本地轻量办公 · v{LITO_VERSION}
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight max-w-3xl">
            优雅草 Lito
          </h1>
          <p className="mt-5 text-lg md:text-xl text-tech-muted-light max-w-2xl leading-relaxed">
            一款轻量的办公软件，支持 Word、Excel、PPT 三大件。跑在自己的电脑上，打开就能改，改完写回本机。不登录，不上传，不插广告。
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={LITO_DOWNLOAD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary min-h-[48px] px-8 text-base shadow-lg shadow-accent/20"
            >
              下载 v{LITO_VERSION} 安装包
            </a>
            <a href="#features" className="btn-outline min-h-[48px] px-6">
              已包含能力
            </a>
            <Link
              href="/privacy/youyacao-lito"
              className="btn-outline min-h-[48px] px-6 border-tech-border text-tech-muted-light hover:border-accent hover:text-accent hover:bg-transparent"
            >
              隐私政策
            </Link>
          </div>

          <p className="mt-6 text-xs text-tech-muted">
            {LITO_RELEASE_DATE} · 成都市一颗优雅草科技有限公司 · 安装目录自选（装入 youyacaolito 文件夹）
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

      <section className="border-b border-tech-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <h2 className="section-title mb-6">研发背景</h2>
          <div className="space-y-4 text-tech-muted-light text-base md:text-lg leading-relaxed">
            <p>
              优雅草同事每天都要打开 Word、Excel、PPT。完整办公套件能做的事情很多，日常真正用到的，常常只是打开一份文件、改几个字、改几格表、改几页幻灯片，然后保存。与此同时，常见套件会带上账号、云同步，启动时还有推荐和各种弹窗。文件要先经过别人的服务，电脑也要为用不到的功能付出体积和等待。
            </p>
            <p>
              优雅草 Lito 是为这件事做的。它跑在自己的电脑上，打开就能改，改完写回本机。不登录，不上传，不插广告，编辑时也不弹出推荐。第一批使用者就是优雅草自己的同事：资料在手上，改完还在手上。先做成自己能天天用的工具，再交给有同样需要的人。
            </p>
            <p>
              所以它故意做得很窄。Word、Excel、PPT 三件套，一次只打开一个文件。能打开的格式就认真打开；暂时做不到的格式会说明原因，而不是悄悄改坏。安装包可以关联这些格式，也可以在文件上右键选择「用优雅草 Lito 打开」。
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-tech-border bg-tech-darker">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h2 className="section-title mb-6">会一直做下去</h2>
          <div className="space-y-4 text-tech-muted-light leading-relaxed">
            <p>
              公开发布是起点，不是功能的终点。后面还会按真实使用里碰到的文件继续补：打开得更完整，编辑更顺手，导出更清楚。更新仍然守住现在的原则：文件留在本机，不把编辑过程变成云服务，也不把更新做成广告。
            </p>
            <p>
              后续会接入 AI。改一份已经打开的文档、整理表里的内容、给幻灯片起草文字，最好就在当前这份文件旁边完成，而不是再打开另一个网站、再把文件传出去。AI
              是编辑能力的延伸；接入方式和范围会在对应版本里单独写清楚。
            </p>
          </div>
        </div>
      </section>

      <section id="versions" className="border-b border-tech-border scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <h2 className="section-title mb-3">版本怎么划分</h2>
          <p className="text-tech-muted-light mb-8 max-w-2xl">
            v0.0.0～v0.0.2 为内部试用；v0.0.3 起对外公开发布。当前下载安装包为{" "}
            <strong className="text-white font-semibold">v{LITO_VERSION}</strong>。
          </p>
          <div className="overflow-x-auto rounded-xl border border-tech-border mb-12">
            <table className="w-full text-left text-sm min-w-[560px]">
              <thead>
                <tr className="bg-tech-card border-b border-tech-border">
                  <th className="px-5 py-3.5 font-semibold text-white w-28">版本</th>
                  <th className="px-5 py-3.5 font-semibold text-white w-48">性质</th>
                  <th className="px-5 py-3.5 font-semibold text-white">这一版主要补上的能力</th>
                </tr>
              </thead>
              <tbody>
                {LITO_VERSION_TABLE.map((row, i) => (
                  <tr
                    key={row.version}
                    className={
                      i % 2 === 0
                        ? "bg-tech-black/40 border-b border-tech-border/60"
                        : "bg-tech-card/30 border-b border-tech-border/60"
                    }
                  >
                    <td className="px-5 py-3.5 text-accent font-medium whitespace-nowrap">
                      {row.version}
                    </td>
                    <td className="px-5 py-3.5 text-tech-muted-light">{row.nature}</td>
                    <td className="px-5 py-3.5 text-tech-muted-light leading-relaxed">
                      {row.summary}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-sm">
            <div className="rounded-xl border border-tech-border bg-tech-card/40 p-5">
              <h3 className="text-white font-semibold mb-2">v0.0.0 内测</h3>
              <p className="text-tech-muted-light leading-relaxed">
                先把「在这台电脑上打开一份办公文件，改完再保存」做通。Word / Excel / PPT
                可新建与打开，最近文件只记本机位置。安装可关联格式与右键「用优雅草 Lito 打开」。
              </p>
            </div>
            <div className="rounded-xl border border-tech-border bg-tech-card/40 p-5">
              <h3 className="text-white font-semibold mb-2">v0.0.1～v0.0.2 内测</h3>
              <p className="text-tech-muted-light leading-relaxed">
                补上 Word 版式与导出、加密表格、查找替换；快捷键按常见习惯配置且可改；设置里可换缓存目录。
              </p>
            </div>
            <div className="rounded-xl border border-tech-border bg-tech-card/40 p-5">
              <h3 className="text-white font-semibold mb-2">v0.0.3 公开发布</h3>
              <p className="text-tech-muted-light leading-relaxed">
                演示文稿导出 PDF / JPG /
                PNG，可选免费文字水印；任务栏与资源管理器按文档类型显示 W / XLS / PPT 图标。
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="border-b border-tech-border bg-tech-darker scroll-mt-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <h2 className="section-title mb-3">公开发布时已经包含的能力</h2>
          <ul className="space-y-3 mb-12">
            {LITO_CAPABILITIES.map((item) => (
              <li key={item.slice(0, 28)} className="flex gap-3 text-tech-muted-light leading-relaxed">
                <span className="text-accent shrink-0">·</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <h3 className="text-white font-semibold text-lg mb-4">从一开始就定下的边界</h3>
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
          <p className="text-tech-muted-light mb-10">首页与 Word / Excel / PPT 编辑界面。</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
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
          <h2 className="section-title mb-4">资料在手上，改完还在手上</h2>
          <p className="text-tech-muted-light mb-8 leading-relaxed">
            下载安装包后自选安装位置；可关联格式、添加右键与桌面快捷方式。安装包暂无代码签名时，Windows
            可能提示未知发布者，请确认下载自官方蓝奏云或本站公示链接。
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href={LITO_DOWNLOAD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary min-h-[48px] px-10"
            >
              立即下载 v{LITO_VERSION}
            </a>
            <Link href="/products" className="btn-outline min-h-[48px] px-6">
              返回产品大全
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
