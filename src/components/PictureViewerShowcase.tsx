import { YOUYACAO_VIEWER_DOWNLOAD_URL } from "@/lib/site-constants";

export const PICTURE_VIEWER_VERSION = "1.0.7";

export const PICTURE_VIEWER_SCREENSHOTS = [
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_3f2d8016524395c743af44939b92a44c.png",
    alt: "优雅草看图软件界面截图 1",
  },
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_ab74038e395484a0bce9fd919a3b0d2d.png",
    alt: "优雅草看图软件界面截图 2",
  },
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_294b1d6043f8a957c1ca542ebb57f663.png",
    alt: "优雅草看图软件界面截图 3",
  },
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_83867cea13500737d5fe4814bac9e341.png",
    alt: "优雅草看图软件界面截图 4",
  },
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_5279bd0c10bb6608d90ad6d7e9727134.png",
    alt: "优雅草看图软件界面截图 5",
  },
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_0f483c92d52b9111ff9bb9a05f3f6511.png",
    alt: "优雅草看图软件界面截图 6",
  },
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_68d444569c9ebca350e6831183fa2ad3.png",
    alt: "优雅草看图软件界面截图 7",
  },
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_f7316cb8d037181e639374626fdabc88.png",
    alt: "优雅草看图软件界面截图 8",
  },
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_2cde51af344ff0d9e4b5fdc29aba1796.png",
    alt: "优雅草看图软件界面截图 9",
  },
] as const;

const VERSION_HIGHLIGHTS = [
  "键盘 ← / → 同目录快速切换上一张、下一张",
  "左转 / 右转 90° 旋转并写入原图（Ctrl+L / Ctrl+R）",
  "品牌图标与安装向导优化，可选关联常见图片格式",
];

/** 优雅草看图软件介绍与截图（产品大全等复用截图常量） */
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
                v{PICTURE_VIEWER_VERSION} 当前版本
              </li>
              {VERSION_HIGHLIGHTS.map((item) => (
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
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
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
