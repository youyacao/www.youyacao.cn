import { SOFTBID_URL } from "@/lib/site-constants";

export const SOFTBID_SCREENSHOTS = [
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_a5640bdada6eb34224fddade98b455ce.png",
    alt: "软标网公开网站截图 1",
  },
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_7e5ee66d13f0c968cf6ea57958c209cc.png",
    alt: "软标网公开网站截图 2",
  },
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_85df80ff98dbbc9237dacfaf7864c266.png",
    alt: "软标网公开网站截图 3",
  },
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_94fc361b6b556640ecfd8cf387e38120.png",
    alt: "软标网公开网站截图 4",
  },
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_2e4d1a6622ddf670d082fe6d111394fd.png",
    alt: "软标网项目详情与会员",
  },
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_b864c2f2e6e2e514d7b57c8d20f18be5.png",
    alt: "软标网会员功能截图",
  },
] as const;

const HIGHLIGHTS = [
  "聚焦四川 / 重庆软件与 IT 服务业招标情报，过滤非行业噪音",
  "采购意向、招标公告、中标成交、合同公示全链路可检索",
  "项目雷达订阅推送、收藏详情、会员套餐；约 15 分钟增量同步",
  "数据永久入库优雅草大数据，支撑后续 AI 投标与市场洞察",
];

/** 首页主推：软标网 SoftBid */
export default function SoftBidShowcase() {
  return (
    <section className="relative border-b border-amber-400/35 bg-gradient-to-b from-amber-500/15 via-tech-black to-tech-black overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_90%_at_15%_-10%,rgba(251,191,36,0.14),transparent)] pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8 mb-8 md:mb-10">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-amber-400 mb-2">
              最新主推 · 公测开放 · 2026年8月27日
            </p>
            <h2 className="text-2xl md:text-4xl font-bold text-white">
              软标网 SoftBid
            </h2>
            <p className="text-tech-muted-light text-sm md:text-base mt-3 leading-relaxed">
              面向<strong className="text-white/90">四川省与重庆市</strong>
              软件与信息技术服务业的垂直招标情报平台。统一采集政府采购与公共资源交易平台上的采购意向、招标公告、中标成交与合同公示，帮助软件企业、系统集成商与业主单位更高效发现项目、跟踪竞品、把握采购节奏。
            </p>
            <ul className="mt-4 space-y-1.5 text-sm text-tech-muted-light">
              {HIGHLIGHTS.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="text-amber-400 shrink-0">·</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col sm:flex-row flex-wrap gap-3 shrink-0 lg:pt-1">
            <a
              href={SOFTBID_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex items-center justify-center min-h-[44px] px-8 bg-amber-400 hover:bg-amber-300 text-tech-black"
            >
              进入软标网
            </a>
            <a
              href="/products#softbid-ruanbiao"
              className="btn-outline inline-flex items-center justify-center min-h-[44px] px-6 border-amber-400/40 text-amber-200"
            >
              在产品大全中查看
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-white mb-4">平台截图</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
            {SOFTBID_SCREENSHOTS.map((shot) => (
              <figure
                key={shot.src}
                className="group rounded-xl overflow-hidden border border-tech-border bg-tech-card/50 hover:border-amber-400/40 transition-colors"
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
          <p className="text-tech-muted text-xs mt-4">
            官网地址：{" "}
            <a
              href={SOFTBID_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-300 hover:underline"
            >
              https://ruanbiao.youyacao.com
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
