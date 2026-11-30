/** 优雅草 AI 音乐平台 · 产品页数据（v3.0.0 产业大版） */

export const MUSIC_PAGE_PATH = "/products/music" as const;

export const MUSIC_VERSION = "3.0.0";

export const MUSIC_RELEASE_DATE = "2026 年 11 月 30 日";

/** 引导站 / 平台介绍 */
export const MUSIC_FUN_URL = "https://musicfun.youyacao.com/" as const;

/** PC 产业工作台 */
export const MUSIC_WORKBENCH_URL = "https://music.youyacao.com" as const;

export const MUSIC_SCREENSHOTS = [
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_c0e8193e45c08c1937de9c2bd613f7f5.png",
    alt: "优雅草AI音乐平台界面截图 1",
  },
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_0abea5be76bc6a76f18fe0ec7fb7a689.png",
    alt: "优雅草AI音乐平台界面截图 2",
  },
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_b8a00772cc2c99ad5c0fc923ae6cc38d.png",
    alt: "优雅草AI音乐平台界面截图 3",
  },
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_07a2858f9a55f3d2360214d4fe1afaa2.png",
    alt: "优雅草AI音乐平台界面截图 4",
  },
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_81b97e88867eba32c37122b396a530bc.png",
    alt: "优雅草AI音乐平台界面截图 5",
  },
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_7a539e691210e41c197e746783350334.png",
    alt: "优雅草AI音乐平台界面截图 6",
  },
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_a7cd53b4b53569f7431f45df433defc8.png",
    alt: "优雅草AI音乐平台界面截图 7",
  },
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_1d28d1c84f30df018a0e0ce2ce6c2634.png",
    alt: "优雅草AI音乐平台界面截图 8",
  },
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_e1aed2d6a65201e7596cbba79a5cca0e.png",
    alt: "优雅草AI音乐平台界面截图 9",
  },
] as const;

export const MUSIC_INDUSTRY_FEATURES: { title: string; path: string; detail: string }[] = [
  {
    title: "产业中枢",
    path: "/industry",
    detail: "艺人、发行、版权的汇总入口，一站进入产业服务。",
  },
  {
    title: "艺人档案",
    path: "/artist",
    detail: "维护艺名、风格、地区、联系方式等档案信息。",
  },
  {
    title: "发行申请",
    path: "/artist/release",
    detail: "平台初审，并说明 TME、网易云、汽水音乐等发行渠道的对接方式。",
  },
  {
    title: "版权申请",
    path: "/copyright",
    detail:
      "音著协、音集协、国家版权保护中心的流程、规则和材料说明；代办 500 灵谱/次，状态从审核中到受理中。",
  },
  {
    title: "版权证书",
    path: "/copyright/certificates",
    detail: "已下证记录管理，方便随时查阅。",
  },
];

export const MUSIC_CREATE_FEATURES: { title: string; detail: string }[] = [
  {
    title: "AI 母带",
    detail: "新增 /music/mastering，任务类型 TYPE_MASTERING，走 FFmpeg loudnorm 与 limiter。",
  },
  {
    title: "超自然处理队列",
    detail:
      "进度条不再长期停在 0%。任务写入 Redis 列表（RPUSH / LPOP），Worker 可迁移旧队列并把卡住的任务重新入队；支持 --once 计划任务模式。",
  },
  {
    title: "更快的进度轮询",
    detail: "页面轮询间隔由 15 秒改为 5 秒，进度更新更快。",
  },
  {
    title: "创作引擎能力",
    detail:
      "覆盖超自然处理、格式转换、音频增强、NCM、声音分离、AI 母带、AI 音乐/音效生成、推广下单等。",
  },
];

export const MUSIC_PLAZA_POINTS: string[] = [
  "标签由「实时动态」改为「音乐处理记录」。",
  "不限日期，只取离当前时间最近的 100 条，不翻页。",
  "覆盖超自然处理、格式转换、音频增强、NCM、声音分离、AI 母带、AI 音乐/音效生成、推广下单。",
  "展示句式：用户{全名}使用{具体功能}功能花费了{灵谱}灵谱处理了《{首字}******》歌曲；音效为「……生成了《{首字}******》音效」。",
  "用户名完整显示；歌名、音效名只留首字，其余固定为 ******。",
];

export const MUSIC_VISUAL_POINTS: string[] = [
  "PC 整体改为深色科技风，对齐引导站 musicfun.youyacao.com 的黑底、细边框、等宽小标题。",
  "顶栏固定，页面向下滚动后变为紧凑态；「创作引擎」「产业服务」改为下拉子菜单。",
  "主按钮、分页、广场选中态使用蓝色 #3B82F6，背景仍为深色。",
  "顶栏「首页」旁增加「平台介绍」，新窗口打开引导站。",
];
