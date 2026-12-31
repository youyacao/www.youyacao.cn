import Link from "next/link";
import {
  LITO_DOWNLOAD_BAIDU_PWD,
  LITO_DOWNLOADS,
  LITO_PAGE_PATH,
  LITO_SETUP_FILENAME,
  LITO_VERSION,
} from "@/lib/lito";

const HIGHLIGHTS = [
  "纯本地 Word / Excel / PPT，打开即用",
  "支持文档编辑、表格计算、幻灯片修改与导出",
  "无广告、无捆绑、无账号，文件只留在本机",
  "官方下载提供蓝奏云与百度网盘，安装包 " + LITO_SETUP_FILENAME,
];

/** 首页 / 产品页主推：优雅草 Lito */
export default function LitoShowcase() {
  return (
    <section className="relative border-b border-accent/30 bg-gradient-to-b from-accent/15 via-tech-black to-tech-black overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_90%_at_20%_-10%,rgba(34,211,238,0.18),transparent)] pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent mb-2">
              最新主推 · 轻量办公 v{LITO_VERSION} · 纯本地 · 无广告
            </p>
            <h2 className="text-2xl md:text-4xl font-bold text-white">
              优雅草 Lito
            </h2>
            <p className="text-tech-muted-light text-sm md:text-base mt-3 leading-relaxed">
              Windows 轻量办公三件套。支持 Word、Excel、PPT，启动快、无广告、不用登录，文件只留在你自己的电脑上。
              先看产品介绍，再从蓝奏云或百度网盘下载官方安装包。
            </p>
            <ul className="mt-4 space-y-1.5 text-sm text-tech-muted-light">
              {HIGHLIGHTS.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="text-accent shrink-0">·</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col sm:flex-row flex-wrap gap-3 shrink-0 lg:pt-1">
            <Link
              href={LITO_PAGE_PATH}
              className="inline-flex items-center justify-center min-h-[44px] px-8 rounded-lg bg-accent hover:bg-accent-hover text-tech-black font-semibold transition-colors"
            >
              查看产品介绍
            </Link>
            {LITO_DOWNLOADS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center min-h-[44px] px-6 rounded-lg border-2 border-accent/60 text-accent font-medium hover:bg-accent hover:text-tech-black hover:border-accent transition-all"
              >
                {item.label}下载
              </a>
            ))}
          </div>
        </div>
        <p className="text-tech-muted text-xs mt-6 leading-relaxed">
          蓝奏云{" "}
          <a
            href={LITO_DOWNLOADS[0].href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent hover:underline"
          >
            {LITO_DOWNLOADS[0].href}
          </a>
          {" · "}
          百度网盘提取码{" "}
          <strong className="text-white tracking-widest">{LITO_DOWNLOAD_BAIDU_PWD}</strong>
        </p>
      </div>
    </section>
  );
}
