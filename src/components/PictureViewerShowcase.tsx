import { YOUYACAO_VIEWER_DOWNLOAD_URL } from "@/lib/site-constants";

export const PICTURE_VIEWER_VERSION = "1.0.3";

export const PICTURE_VIEWER_SCREENSHOTS = [
  {
    src: "https://qiniudoccun.youyacao.com//showdoc_23a2c708c52e1627c1c0dd391326b1e1.png",
    alt: "优雅草看图软件界面截图 1",
  },
  {
    src: "https://qiniudoccun.youyacao.com//showdoc_c7518bfa854e1804208ad7627ed7def5.png",
    alt: "优雅草看图软件界面截图 2",
  },
  {
    src: "https://qiniudoccun.youyacao.com//showdoc_ca27268ddec9c966db21aefd55aaf75e.png",
    alt: "优雅草看图软件界面截图 3",
  },
  {
    src: "https://qiniudoccun.youyacao.com//showdoc_76334d2f7ce3cef21e595fa03bba3775.png",
    alt: "优雅草看图软件界面截图 4",
  },
] as const;

const V103_HIGHLIGHTS = [
  "键盘 ← / → 同目录快速切换上一张、下一张",
  "左转 / 右转 90° 旋转并写入原图（Ctrl+L / Ctrl+R）",
  "品牌图标与安装向导优化，可选关联常见图片格式",
];

/** 首页 / 产品页：优雅草看图软件 v1.0.3 介绍与截图 */
export default function PictureViewerShowcase() {
  return (
    <section className="relative border-b border-tech-border bg-gradient-to-b from-tech-card/40 via-tech-black to-tech-black overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_80%_at_80%_0%,rgba(34,211,238,0.06),transparent)] pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8 mb-8 md:mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent mb-2">
              桌面工具 · 免费看图 · 无广告
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-white">
              优雅草免费看图软件
              <span className="text-tech-muted-light font-normal text-lg ml-2">
                v{PICTURE_VIEWER_VERSION}
              </span>
            </h2>
            <p className="text-tech-muted-light text-sm md:text-base mt-3 leading-relaxed">
              Windows 本地看图，不含广告、无多余捆绑。支持 PNG、JPG/GIF（含动图）、WebP、BMP、ICO、SVG；可打开单图或整文件夹、拖放打开；适应窗口、滚轮缩放与平移。NSIS 安装包，可卸载，安装时可关联系统默认打开方式。
            </p>
            <ul className="mt-4 space-y-1.5 text-sm text-tech-muted-light">
              <li className="text-accent/90 font-medium text-xs uppercase tracking-wide mb-2">
                v1.0.3 更新（2026-06-21）
              </li>
              {V103_HIGHLIGHTS.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="text-accent shrink-0">·</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col sm:flex-row flex-wrap gap-3 shrink-0 lg:pt-2">
            <a
              href={YOUYACAO_VIEWER_DOWNLOAD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex items-center justify-center min-h-[44px] px-8"
            >
              下载 v{PICTURE_VIEWER_VERSION} 安装包
            </a>
            <a
              href="/products#youyacao-picture-viewer"
              className="btn-outline inline-flex items-center justify-center min-h-[44px] px-6"
            >
              在产品大全中查看
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-white mb-4">产品截图</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
            {PICTURE_VIEWER_SCREENSHOTS.map((shot) => (
              <figure
                key={shot.src}
                className="group rounded-xl overflow-hidden border border-tech-border bg-tech-card/50 hover:border-accent/40 transition-colors"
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
      </div>
    </section>
  );
}
