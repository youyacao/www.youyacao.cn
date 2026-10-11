import Link from "next/link";
import { YOUYACAO_VIEWER_DOWNLOAD_URL } from "@/lib/site-constants";
import {
  PICTURE_VIEWER_PAGE_PATH,
  PICTURE_VIEWER_SCREENSHOTS,
  PICTURE_VIEWER_VERSION,
} from "@/lib/picture-viewer";

export { PICTURE_VIEWER_SCREENSHOTS, PICTURE_VIEWER_VERSION };

const VERSION_HIGHLIGHTS = [
  "裁剪 / 水印 / 压缩 / 批量压缩 / 格式转换 / 打印",
  "支持 PDF、AVIF、TIFF 等更多格式；键盘 ← / → 切换",
  "左转 / 右转 90° 写入原图；无广告、可安装可卸载",
];

/** 优雅草看图软件介绍摘要（入口指向独立产品页） */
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
              优雅草看图软件
              <span className="text-tech-muted-light font-normal text-lg ml-2">
                v{PICTURE_VIEWER_VERSION}
              </span>
            </h2>
            <p className="text-tech-muted-light text-sm md:text-base mt-3 leading-relaxed">
              Windows 本地看图，不含广告、无多余捆绑。支持 PNG、JPG/GIF、WebP、BMP、ICO、SVG、AVIF、TIFF、PDF
              等；浏览、旋转、裁剪、水印、压缩与打印一站搞定。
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
            <Link
              href={PICTURE_VIEWER_PAGE_PATH}
              className="btn-primary inline-flex items-center justify-center min-h-[44px] px-8"
            >
              查看产品介绍
            </Link>
            <a
              href={YOUYACAO_VIEWER_DOWNLOAD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline inline-flex items-center justify-center min-h-[44px] px-6"
            >
              下载安装包
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-white mb-4">产品截图</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
            {PICTURE_VIEWER_SCREENSHOTS.slice(0, 6).map((shot) => (
              <Link
                key={shot.src}
                href={PICTURE_VIEWER_PAGE_PATH}
                className="group rounded-xl overflow-hidden border border-tech-border bg-tech-card/50 hover:border-accent/40 transition-colors block"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={shot.src}
                  alt={shot.alt}
                  loading="lazy"
                  className="w-full h-auto object-cover object-top group-hover:opacity-95 transition-opacity"
                />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
