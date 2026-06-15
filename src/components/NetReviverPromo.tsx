import { YOUYACAO_NET_REVIVER_DOWNLOAD_URL } from "@/lib/site-constants";

type Variant = "banner" | "footer";

interface NetReviverPromoProps {
  variant?: Variant;
}

/** 优雅草断网急救箱：官网首页 / 产品页顶部推荐 */
export default function NetReviverPromo({
  variant = "banner",
}: NetReviverPromoProps) {
  if (variant === "footer") {
    return (
      <div className="border-b border-sky-500/25 bg-gradient-to-r from-sky-500/10 via-tech-black to-tech-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <p className="text-sm text-tech-muted-light">
            <span className="font-semibold text-sky-300">最新 · 优雅草断网急救箱</span>
            <span className="hidden sm:inline">
              {" "}
              — Windows 一键网络诊断与修复，绿色便携 v1.0.0
            </span>
          </p>
          <a
            href={YOUYACAO_NET_REVIVER_DOWNLOAD_URL}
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
    <section className="relative border-b border-sky-400/40 bg-gradient-to-r from-sky-500/25 via-accent/10 to-tech-black overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_100%_at_12%_-20%,rgba(56,189,248,0.18),transparent)] pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-sky-400 mb-1.5">
            最新发布 · 2026年6月 · 免费 Windows 绿色便携版
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-white">
            优雅草断网急救箱
            <span className="text-tech-muted-light font-normal text-lg ml-2">
              NetReviver v1.0.0
            </span>
          </h2>
          <p className="text-tech-muted-light text-sm md:text-base mt-2 leading-relaxed">
            优雅草科技出品的 Windows 本地网络诊断与修复工具，口号<strong className="text-white/90">「一键诊断，网络即通」</strong>
            ：覆盖网卡与 DHCP、DNS 测速优化、Hosts 劫持检测、系统代理、Winsock/LSP、延迟与上网连通性等模块；修复前自动备份，操作需您手动确认，全程本地不上传隐私。便携绿色版解压即用，无需安装。
          </p>
          <p className="text-tech-muted text-xs mt-2">
            运行平台：Windows 7 SP1+（推荐 Win10/11）· x64 · 需管理员权限
          </p>
        </div>
        <div className="flex flex-col sm:flex-row flex-wrap gap-3 shrink-0">
          <a
            href={YOUYACAO_NET_REVIVER_DOWNLOAD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-flex items-center justify-center min-h-[44px] px-8 text-center"
          >
            立即下载压缩包
          </a>
          <a
            href="/products#youyacao-net-reviver"
            className="btn-outline inline-flex items-center justify-center min-h-[44px] px-6 text-center"
          >
            在产品大全中查看
          </a>
        </div>
      </div>
    </section>
  );
}
