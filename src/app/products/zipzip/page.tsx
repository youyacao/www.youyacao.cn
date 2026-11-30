import Link from "next/link";
import type { Metadata } from "next";
import {
  ZIPZIP_CAPABILITIES,
  ZIPZIP_CLI,
  ZIPZIP_DOWNLOAD_URL,
  ZIPZIP_PROMISES,
  ZIPZIP_RELEASE_DATE,
  ZIPZIP_ROADMAP,
  ZIPZIP_SCREENSHOTS,
  ZIPZIP_SOURCE_REPOS,
  ZIPZIP_VERSION,
} from "@/lib/zipzip";

export const metadata: Metadata = {
  title: `优雅草 ZipZip v${ZIPZIP_VERSION} - 优雅草软件大全`,
  description:
    "优雅草 ZipZip：Windows 快速纯净无广告免费压缩解压工具 v1.0.5。ZIP 压缩/解压与 AES-256 加密、RAR/7z 等解压、右键菜单、拖拽批量与进度可取消。MIT 开源。",
};

export default function ZipZipPage() {
  const heroShot = ZIPZIP_SCREENSHOTS[0];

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
            <span className="text-tech-muted-light">ZipZip</span>
          </nav>

          <p className="text-accent text-sm font-semibold tracking-wide mb-3">
            Windows · 压缩解压 · 无广告 · 免费 · v{ZIPZIP_VERSION}
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight max-w-3xl">
            优雅草 ZipZip
          </h1>
          <p className="mt-5 text-lg md:text-xl text-tech-muted-light max-w-2xl leading-relaxed">
            给 Windows 做的压缩解压工具。打开就能用，压完就走：没有广告，没有会员，核心功能不收费。名字取的是「唰唰两下就搞定」。
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={ZIPZIP_DOWNLOAD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary min-h-[48px] px-8 text-base shadow-lg shadow-accent/20"
            >
              下载 v{ZIPZIP_VERSION} 安装包
            </a>
            <a href="#features" className="btn-outline min-h-[48px] px-6">
              功能一览
            </a>
            <Link
              href="/privacy/youyacao-zipzip"
              className="btn-outline min-h-[48px] px-6 border-tech-border text-tech-muted-light hover:border-accent hover:text-accent hover:bg-transparent"
            >
              隐私政策
            </Link>
          </div>

          <p className="mt-6 text-xs text-tech-muted">
            {ZIPZIP_RELEASE_DATE} 发布 · 优雅草科技卓伊凡 · Windows 10 及以上 x64 · MIT
          </p>
        </div>
      </section>

      <section className="border-b border-tech-border bg-tech-darker/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {ZIPZIP_PROMISES.map((item) => (
            <div key={item.title} className="text-center sm:text-left">
              <p className="text-white font-semibold">{item.title}</p>
              <p className="text-sm text-tech-muted mt-1">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-b border-tech-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <h2 className="section-title mb-6">它解决什么问题</h2>
          <div className="space-y-4 text-tech-muted-light text-base md:text-lg leading-relaxed">
            <p>
              压缩和解压是电脑上最常见的操作之一。很多人电脑上没装压缩软件，临时去网上找，下载到的却是要付钱、弹广告、捆绑安装的程序。一个双击就能完成的动作，被做成了半小时的流程。
            </p>
            <p>
              ZipZip 只做这一件事，并且把三件不该出现的东西拿掉：无广告、纯净、免费。这一版是可以安装、可以右键调用的 PC 程序，不是界面草图。
            </p>
          </div>
        </div>
      </section>

      <section id="features" className="border-b border-tech-border bg-tech-darker scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <h2 className="section-title mb-3">这一版已经能做的事</h2>
          <p className="text-tech-muted-light mb-10 max-w-2xl">
            智能默认是「标准」压缩档。普通使用不用改参数。需要更快时选「存储」或「快速」，需要更小选「较小」。大文件压缩会走多线程 Deflate；一次解压多个压缩包时，最多同时处理 4 个。
          </p>
          <div className="overflow-x-auto rounded-xl border border-tech-border">
            <table className="w-full text-left text-sm min-w-[560px]">
              <thead>
                <tr className="bg-tech-card border-b border-tech-border">
                  <th className="px-5 py-3.5 font-semibold text-white w-48">能力</th>
                  <th className="px-5 py-3.5 font-semibold text-white">现状</th>
                </tr>
              </thead>
              <tbody>
                {ZIPZIP_CAPABILITIES.map((row, i) => (
                  <tr
                    key={row.capability}
                    className={
                      i % 2 === 0
                        ? "bg-tech-black/40 border-b border-tech-border/60"
                        : "bg-tech-card/30 border-b border-tech-border/60"
                    }
                  >
                    <td className="px-5 py-3.5 text-accent font-medium whitespace-nowrap align-top">
                      {row.capability}
                    </td>
                    <td className="px-5 py-3.5 text-tech-muted-light leading-relaxed">
                      {row.status}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section id="screenshots" className="border-b border-tech-border scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <h2 className="section-title mb-3">产品截图</h2>
          <p className="text-tech-muted-light mb-10">主窗口、预览与压缩进度。</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
            {ZIPZIP_SCREENSHOTS.map((shot) => (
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

      <section id="howto" className="border-b border-tech-border bg-tech-darker scroll-mt-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <h2 className="section-title mb-6">怎么用</h2>

          <h3 className="text-white font-semibold text-lg mb-3">主窗口</h3>
          <ul className="space-y-3 mb-10 text-tech-muted-light leading-relaxed">
            <li className="flex gap-2">
              <span className="text-accent shrink-0">·</span>
              <span>
                拖进文件或文件夹进入待压缩列表，点「压缩为 ZIP」，选择保存位置、压缩档和是否加密。
              </span>
            </li>
            <li className="flex gap-2">
              <span className="text-accent shrink-0">·</span>
              <span>
                拖进压缩包或点「打开压缩包」先预览；可搜索、全选、只解勾选或全部解压。
              </span>
            </li>
            <li className="flex gap-2">
              <span className="text-accent shrink-0">·</span>
              <span>
                ZIP 可追加或删除条目；RAR、7z 等格式只能看和解，不能改包。
              </span>
            </li>
            <li className="flex gap-2">
              <span className="text-accent shrink-0">·</span>
              <span>
                拖进多个压缩包时，可选择批量解压，或再打包成一个新的 ZIP。
              </span>
            </li>
            <li className="flex gap-2">
              <span className="text-accent shrink-0">·</span>
              <span>
                加密需输入两次密码，可切换明文显示；密码只用于这一次操作，不会写进日志。忘记密码无法恢复。
              </span>
            </li>
          </ul>

          <h3 className="text-white font-semibold text-lg mb-3">右键菜单</h3>
          <p className="text-tech-muted-light leading-relaxed mb-4">
            第一次正常启动时，在当前用户下注册菜单，不改系统级设置，也不弹安装向导：
          </p>
          <ul className="space-y-2 mb-4 text-tech-muted-light">
            <li className="flex gap-2">
              <span className="text-accent shrink-0">·</span>
              <span>文件/文件夹：ZipZip 压缩为 ZIP；ZipZip 压缩并加密…</span>
            </li>
            <li className="flex gap-2">
              <span className="text-accent shrink-0">·</span>
              <span>
                压缩包：用 ZipZip 打开；解压到当前文件夹；解压到同名文件夹
              </span>
            </li>
          </ul>
          <p className="text-tech-muted-light text-sm leading-relaxed mb-10">
            安装时可选择关联 ZIP、RAR、7z、TAR、GZ、BZ2、XZ 等格式；之后可在设置里改。右键菜单也可关闭并清理菜单项。
          </p>

          <h3 className="text-white font-semibold text-lg mb-3">命令行</h3>
          <p className="text-tech-muted-light text-sm mb-4 leading-relaxed">
            给右键和脚本用。窗口程序没有独立控制台，这些命令会打开对应界面：
          </p>
          <pre className="rounded-xl border border-tech-border bg-tech-black/60 px-4 py-4 text-xs md:text-sm text-tech-muted-light overflow-x-auto mb-6 font-mono leading-relaxed">{`ZipZip.exe
ZipZip.exe --help
ZipZip.exe --open "D:\\资料\\合同.zip"
ZipZip.exe --compress "D:\\资料\\a.txt" "D:\\资料\\b"
ZipZip.exe --quick-compress "D:\\资料\\照片"
ZipZip.exe --extract-here "D:\\资料\\合同.zip"
ZipZip.exe --extract-to "D:\\资料\\合同.rar"`}</pre>
          <div className="overflow-x-auto rounded-xl border border-tech-border">
            <table className="w-full text-left text-sm min-w-[480px]">
              <thead>
                <tr className="bg-tech-card border-b border-tech-border">
                  <th className="px-4 py-3 font-semibold text-white w-40">命令</th>
                  <th className="px-4 py-3 font-semibold text-white">行为</th>
                </tr>
              </thead>
              <tbody>
                {ZIPZIP_CLI.map((row, i) => (
                  <tr
                    key={row.cmd}
                    className={
                      i % 2 === 0
                        ? "bg-tech-black/40 border-b border-tech-border/60"
                        : "bg-tech-card/30 border-b border-tech-border/60"
                    }
                  >
                    <td className="px-4 py-3 font-mono text-accent whitespace-nowrap">
                      {row.cmd}
                    </td>
                    <td className="px-4 py-3 text-tech-muted-light">{row.behavior}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="border-b border-tech-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h2 className="section-title mb-6">还没做、后面再加的</h2>
          <p className="text-tech-muted-light mb-6 leading-relaxed">
            这些写在产品规划里，这一版故意没有塞进来。原则不变：以后加功能，也不加广告、不捆绑、不把现有核心功能改成付费。
          </p>
          <ul className="space-y-3 text-tech-muted-light">
            {ZIPZIP_ROADMAP.map((item) => (
              <li key={item.slice(0, 24)} className="flex gap-2 leading-relaxed">
                <span className="text-accent shrink-0">·</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-b border-tech-border bg-tech-darker">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h2 className="section-title mb-6">技术与数据</h2>
          <ul className="space-y-3 text-tech-muted-light leading-relaxed mb-8">
            <li className="flex gap-2">
              <span className="text-accent shrink-0">·</span>
              <span>.NET 8 WPF 桌面程序；界面与压缩引擎分离。退出后无常驻进程。</span>
            </li>
            <li className="flex gap-2">
              <span className="text-accent shrink-0">·</span>
              <span>
                创建 ZIP 使用 DotNetZip（UTF-8 文件名、Zip64、并行 Deflate）；读取与解压使用
                SharpCompress。
              </span>
            </li>
            <li className="flex gap-2">
              <span className="text-accent shrink-0">·</span>
              <span>
                有密码 ZIP 使用 AES-256；解压前检查路径穿越；压缩先写 .part
                临时文件再替换。
              </span>
            </li>
            <li className="flex gap-2">
              <span className="text-accent shrink-0">·</span>
              <span>
                设置与日志在 %AppData%\YouYaCao\ZipZip\；密码不会保存在设置里。右键只写
                HKEY_CURRENT_USER。
              </span>
            </li>
            <li className="flex gap-2">
              <span className="text-accent shrink-0">·</span>
              <span>协议 MIT。RAR 压缩需官方授权，本版不解压以外的 RAR 生成。</span>
            </li>
          </ul>
          <div className="flex flex-wrap gap-3">
            {ZIPZIP_SOURCE_REPOS.map((repo) => (
              <a
                key={repo.href}
                href={repo.href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline min-h-[40px] px-5 text-sm"
              >
                源码 · {repo.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-accent/10 via-transparent to-transparent pointer-events-none" />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20 text-center">
          <h2 className="section-title mb-4">唰唰两下就搞定</h2>
          <p className="text-tech-muted-light mb-8 leading-relaxed">
            下载安装包后按向导安装（默认当前用户目录，无需管理员）。安装时会展示用户协议与隐私政策，并可选关联压缩格式。
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href={ZIPZIP_DOWNLOAD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary min-h-[48px] px-10"
            >
              立即下载 v{ZIPZIP_VERSION}
            </a>
            <Link href="/products" className="btn-outline min-h-[48px] px-6">
              返回产品大全
            </Link>
            <Link
              href="/terms/youyacao-zipzip"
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
