import Link from "next/link";
import {
  MUSIC_FUN_URL,
  MUSIC_PAGE_PATH,
  MUSIC_VERSION,
  MUSIC_WORKBENCH_URL,
} from "@/lib/music-platform";

const HIGHLIGHTS = [
  "PC 端推进到音乐产业工作台：艺人档案、发行申请、版权代办与证书",
  "创作引擎：超自然处理、AI 母带、格式转换、声音分离与生成等",
  "深色科技风对齐引导站；广场展示最近 100 条脱敏处理记录",
  "先看平台介绍，再进入工作台正式使用",
];

/** 首页 / 产品页主推：优雅草 AI 音乐平台 */
export default function MusicShowcase() {
  return (
    <section className="relative border-b border-blue-400/30 bg-gradient-to-b from-blue-500/15 via-tech-black to-tech-black overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_90%_at_20%_-10%,rgba(59,130,246,0.16),transparent)] pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-300 mb-2">
              最新主推 · 产业大版 v{MUSIC_VERSION} · 音乐工作台
            </p>
            <h2 className="text-2xl md:text-4xl font-bold text-white">
              优雅草 AI 音乐平台
            </h2>
            <p className="text-tech-muted-light text-sm md:text-base mt-3 leading-relaxed">
              本版把 PC 端从功能工具站推进到音乐产业工作台——创作引擎与艺人 / 发行 /
              版权产业服务放在同一套深色界面里。先打开引导站了解定位，再进入工作台处理音频、提交发行与版权申请。
            </p>
            <ul className="mt-4 space-y-1.5 text-sm text-tech-muted-light">
              {HIGHLIGHTS.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="text-blue-300 shrink-0">·</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col sm:flex-row flex-wrap gap-3 shrink-0 lg:pt-1">
            <Link
              href={MUSIC_PAGE_PATH}
              className="inline-flex items-center justify-center min-h-[44px] px-8 rounded-lg bg-blue-500 hover:bg-blue-400 text-white font-semibold transition-colors"
            >
              查看产品介绍
            </Link>
            <a
              href={MUSIC_FUN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center min-h-[44px] px-6 rounded-lg border-2 border-blue-400/60 text-blue-200 font-medium hover:bg-blue-500 hover:text-white hover:border-blue-500 transition-all"
            >
              平台介绍
            </a>
            <a
              href={MUSIC_WORKBENCH_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center min-h-[44px] px-6 rounded-lg border border-tech-border text-tech-muted-light hover:border-blue-400/50 hover:text-blue-300 transition-colors"
            >
              进入工作台
            </a>
          </div>
        </div>
        <p className="text-tech-muted text-xs mt-6">
          引导站{" "}
          <a
            href={MUSIC_FUN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-300 hover:underline"
          >
            musicfun.youyacao.com
          </a>
          {" · "}
          工作台{" "}
          <a
            href={MUSIC_WORKBENCH_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-300 hover:underline"
          >
            music.youyacao.com
          </a>
        </p>
      </div>
    </section>
  );
}
