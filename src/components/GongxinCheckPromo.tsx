import {
  GONGXIN_CHECK_URL_H5,
  GONGXIN_CHECK_URL_PC,
} from "@/lib/site-constants";

type Variant = "banner" | "footer";

interface GongxinCheckPromoProps {
  variant?: Variant;
}

/** 优雅草·公信查：官网聚合页 / 产品页 / 页脚共用介绍与双端入口 */
export default function GongxinCheckPromo({
  variant = "banner",
}: GongxinCheckPromoProps) {
  const feeNote =
    "当前为公测期，暂未向用户收费；若后续大模型与运维等成本持续走高，可能会收取少量费用，正式收费前将提前公告。";

  if (variant === "footer") {
    return (
      <div className="border-b border-accent/30 bg-gradient-to-r from-accent/15 via-tech-darker to-tech-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <p className="text-sm text-tech-muted-light leading-relaxed max-w-3xl">
            <span className="font-semibold text-accent">最新 · 优雅草·公信查</span>
            <span className="text-white/90">
              {" "}
              非官方、民间参考的公开信息辅助查询：协助防范冒充公职人员等诈骗，并提供招考与编制结构等公开层面的检索提示（重要结论请以人社、人事考试等权威渠道为准）。
            </span>
            <span className="block text-xs text-tech-muted mt-1.5">{feeNote}</span>
          </p>
          <div className="flex flex-wrap gap-2 shrink-0">
            <a
              href={GONGXIN_CHECK_URL_PC}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex items-center justify-center text-sm px-4 py-2"
            >
              打开 PC 网页版
            </a>
            <a
              href={GONGXIN_CHECK_URL_H5}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline inline-flex items-center justify-center text-sm px-4 py-2"
            >
              打开手机版（H5）
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <section className="relative border-b border-accent/40 bg-gradient-to-r from-accent/30 via-accent/12 to-tech-black overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_100%_at_15%_-30%,rgba(34,211,238,0.18),transparent)] pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-accent mb-1.5">
            最新主推 · 公测开放
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-white">
            优雅草·公信查
          </h2>
          <p className="text-tech-muted-light text-sm md:text-base mt-2 leading-relaxed">
            由优雅草科技、创始人卓伊凡发起的<strong className="text-white/95">非官方、仅供参考</strong>
            的公开信息辅助工具：帮助您在面对「自称在编、自称领导」等话术时，对已公开的政务与媒体线索做归纳提示；并在合规前提下提供招考与体制相关<strong className="text-white/95">可复核的检索路径说明</strong>（不替代任何官方认定）。
          </p>
          <p className="text-tech-muted text-xs md:text-sm mt-2 leading-relaxed border-l-2 border-accent/50 pl-3">
            {feeNote}
          </p>
        </div>
        <div className="flex flex-col sm:flex-row flex-wrap gap-3 shrink-0 w-full sm:w-auto">
          <a
            href={GONGXIN_CHECK_URL_PC}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-flex items-center justify-center min-h-[44px] px-6 text-center"
          >
            进入 PC 网页端
            <span className="block text-[11px] font-normal opacity-90 mt-0.5 sm:hidden">
              gxcpc.youyacao.com
            </span>
          </a>
          <a
            href={GONGXIN_CHECK_URL_H5}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline inline-flex items-center justify-center min-h-[44px] px-6 text-center border-accent/50 text-accent hover:bg-accent/10"
          >
            进入手机端（H5）
            <span className="block text-[11px] font-normal opacity-90 mt-0.5 sm:hidden">
              gxch5.youyacao.com
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
