import Link from "next/link";
import {
  GAME_STUDIO_CURRENT_GAME,
  GAME_STUDIO_PAGE_PATH,
  GAME_STUDIO_RELEASE_DATE,
  GAME_STUDIO_URL,
} from "@/lib/game-studio";

const HIGHLIGHTS = [
  `当前支持《${GAME_STUDIO_CURRENT_GAME}》，后续会陆续扩展更多平台`,
  "代肝托管、训练指导、打榜冲分、巅峰赛专项，共 4 类服务、24 个套餐",
  "老板工作台：选服下单、支付宝支付、进度报备、验收评价、售后与自助开票",
  "电脑浏览器与手机 H5 共用同一官网，无需再单独部署手机站",
];

/** 首页 / 产品页主推：优雅草游戏工作室 */
export default function GameStudioShowcase() {
  return (
    <section className="relative border-b border-emerald-400/30 bg-gradient-to-b from-emerald-500/15 via-tech-black to-tech-black overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_90%_at_20%_-10%,rgba(16,185,129,0.18),transparent)] pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-300 mb-2">
              最新主推 · {GAME_STUDIO_RELEASE_DATE} 正式发布 · 优雅草科技旗下工作室
            </p>
            <h2 className="text-2xl md:text-4xl font-bold text-white">
              优雅草游戏工作室
            </h2>
            <p className="text-tech-muted-light text-sm md:text-base mt-3 leading-relaxed">
              由卓伊凡领衔，面向《{GAME_STUDIO_CURRENT_GAME}》提供企业化代肝、训练、打榜和巅峰赛专项服务。
              同日上线官网、老板工作台与管理后台。先看产品介绍，再进入官网下单与跟踪进度。
            </p>
            <ul className="mt-4 space-y-1.5 text-sm text-tech-muted-light">
              {HIGHLIGHTS.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="text-emerald-300 shrink-0">·</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col sm:flex-row flex-wrap gap-3 shrink-0 lg:pt-1">
              <Link
                href={GAME_STUDIO_PAGE_PATH}
                className="inline-flex items-center justify-center min-h-[44px] px-8 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-white font-semibold transition-colors"
              >
                查看产品介绍
              </Link>
              <a
                href={GAME_STUDIO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center min-h-[44px] px-6 rounded-lg border-2 border-emerald-400/60 text-emerald-200 font-medium hover:bg-emerald-500 hover:text-white hover:border-emerald-500 transition-all"
              >
                进入官网
              </a>
            </div>
        </div>
        <p className="text-tech-muted text-xs mt-6">
          正式官网{" "}
          <a
            href={GAME_STUDIO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-emerald-300 hover:underline"
          >
            game.youyacao.com
          </a>
          {" · "}
          PC / H5 共用
        </p>
      </div>
    </section>
  );
}
