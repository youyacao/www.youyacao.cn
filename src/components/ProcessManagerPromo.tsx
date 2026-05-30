import { YOUYACAO_PROCESS_MANAGER_DOWNLOAD_URL } from "@/lib/site-constants";

type Variant = "banner" | "footer";

interface ProcessManagerPromoProps {
  variant?: Variant;
}

/** 优雅草进程管理器：官网首页 / 产品页顶部推荐 */
export default function ProcessManagerPromo({
  variant = "banner",
}: ProcessManagerPromoProps) {
  if (variant === "footer") {
    return (
      <div className="border-b border-tech-border bg-tech-black/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <p className="text-sm text-tech-muted-light">
            <span className="font-semibold text-white">最新 · 优雅草进程管理器</span>
            <span className="hidden sm:inline"> — Windows 进程 / 端口 / 解除文件占用，免费单机版 v0.1.0</span>
          </p>
          <a
            href={YOUYACAO_PROCESS_MANAGER_DOWNLOAD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-flex items-center justify-center text-sm px-4 py-2 shrink-0"
          >
            立即下载
          </a>
        </div>
      </div>
    );
  }

  return (
    <section className="relative border-b border-accent/45 bg-gradient-to-r from-emerald-500/20 via-accent/15 to-tech-black overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_100%_at_10%_-20%,rgba(52,211,153,0.15),transparent)] pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400 mb-1.5">
            最新发布 · 2026年5月30日 · 免费 Windows 桌面端
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-white">
            优雅草进程管理器
          </h2>
          <p className="text-tech-muted-light text-sm md:text-base mt-2 leading-relaxed">
            由优雅草科技自主研发的轻量级单机进程管理工具：快速查看进程与 CPU/内存占用、分析 TCP/UDP 端口、结束异常进程；编译部署时文件被锁可一键解除占用，并可选用资源管理器右键「使用优雅草解除占用」。面向开发者与运维日常排障，安装包基于 Inno Setup。
          </p>
          <p className="text-tech-muted text-xs mt-2">
            运行平台：Windows 10 / 11（x64）· 当前版本 v0.1.0
          </p>
        </div>
        <div className="flex flex-col sm:flex-row flex-wrap gap-3 shrink-0">
          <a
            href={YOUYACAO_PROCESS_MANAGER_DOWNLOAD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-flex items-center justify-center min-h-[44px] px-8 text-center"
          >
            立即下载安装包
          </a>
          <a
            href="/products#youyacao-process-manager"
            className="btn-outline inline-flex items-center justify-center min-h-[44px] px-6 text-center"
          >
            在产品大全中查看
          </a>
        </div>
      </div>
    </section>
  );
}
