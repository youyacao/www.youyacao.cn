import { MEIGONG_URL } from "@/lib/site-constants";

const HIGHLIGHTS = [
  "专为电商场景：主图、详情物料、广告图一站式出图，少切工具、少返工",
  "画布工作流可视化编排，常用模板可复用，团队协作更稳",
  "对话创作 + 图片生成，提示词到成图链路打通，适合日常改款与测图",
  "素材、产品、作品统一管理，钱包套餐按算力计费，用多少算多少",
];

/** 首页 / 产品页主推：优雅草 AI 美工平台 */
export default function MeigongShowcase() {
  return (
    <section className="relative border-b border-violet-400/35 bg-gradient-to-b from-violet-500/20 via-fuchsia-500/10 to-tech-black overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_90%_at_20%_-10%,rgba(167,139,250,0.18),transparent)] pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-violet-300 mb-2">
              最新主推 · 电商 AI 美工 · 务实好用
            </p>
            <h2 className="text-2xl md:text-4xl font-bold text-white">
              优雅草 AI 美工平台
            </h2>
            <p className="text-tech-muted-light text-sm md:text-base mt-3 leading-relaxed">
              面向电商卖家与运营的 AI
              视觉创作平台——不是堆概念，而是把「出图、改图、管素材、算账」收进同一套工作流。你在做主图、测款、出广告物料时，能直接在画布里编排，用对话与生成模型快速出图，再把作品沉淀进资产库；算力按套餐扣费，成本见得着、控得住。
            </p>
            <p className="text-tech-muted-light text-sm md:text-base mt-3 leading-relaxed">
              适合日常上新、活动改图、多店铺复用模板的团队：少打开十几个软件来回导图，多把时间花在选款与转化上。现在就打开平台，用真实业务图跑一遍流程，感触最准。
            </p>
            <ul className="mt-4 space-y-1.5 text-sm text-tech-muted-light">
              {HIGHLIGHTS.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="text-violet-300 shrink-0">·</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col sm:flex-row flex-wrap gap-3 shrink-0 lg:pt-1">
            <a
              href={MEIGONG_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex items-center justify-center min-h-[44px] px-8 bg-violet-400 hover:bg-violet-300 text-tech-black"
            >
              进入 AI 美工平台
            </a>
            <a
              href="/products#youyacao-aimeigong"
              className="btn-outline inline-flex items-center justify-center min-h-[44px] px-6 border-violet-400/40 text-violet-200"
            >
              在产品大全中查看
            </a>
          </div>
        </div>
        <p className="text-tech-muted text-xs mt-6">
          官网：{" "}
          <a
            href={MEIGONG_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-violet-300 hover:underline"
          >
            https://meigong.youyacao.com
          </a>
        </p>
      </div>
    </section>
  );
}
