/** 优雅草清理器 · 产品页数据（v1.0.2） */

export const CLEANER_PAGE_PATH = "/products/cleaner" as const;

export const CLEANER_VERSION = "1.0.2";

export const CLEANER_RELEASE_DATE = "2026 年 12 月 30 日";

export const CLEANER_FIRST_RELEASE_DATE = "2026 年 9 月 14 日";

export const CLEANER_SETUP_FILENAME = "优雅草清理器 Setup 1.0.2.exe" as const;

/** 蓝奏云下载 */
export const CLEANER_DOWNLOAD_LANZOU_URL =
  "https://youyacao.lanzouq.com/i5Amw4l9jq5a" as const;

/** 百度网盘下载 */
export const CLEANER_DOWNLOAD_BAIDU_URL =
  "https://pan.baidu.com/s/1OsiLLmb6imajsOs1RwRZBw?pwd=tfkf" as const;

export const CLEANER_DOWNLOAD_BAIDU_PWD = "tfkf" as const;

/** @deprecated 兼容旧引用，默认指向蓝奏云 */
export const CLEANER_DOWNLOAD_URL = CLEANER_DOWNLOAD_LANZOU_URL;

export const CLEANER_SOURCE_REPOS = [
  {
    id: "gitcode",
    label: "GitCode",
    href: "https://gitcode.com/youyacao/youyacaocleaner",
  },
  {
    id: "github",
    label: "GitHub",
    href: "https://github.com/youyacao/youyacaocleaner",
  },
] as const;

export const CLEANER_DOWNLOADS = [
  {
    id: "lanzou",
    label: "蓝奏云",
    href: CLEANER_DOWNLOAD_LANZOU_URL,
    note: "官方安装包直链",
  },
  {
    id: "baidu",
    label: "百度网盘",
    href: CLEANER_DOWNLOAD_BAIDU_URL,
    note: `提取码 ${CLEANER_DOWNLOAD_BAIDU_PWD}`,
  },
] as const;

export const CLEANER_SCREENSHOTS = [
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_ad3d94406821f7b68972aab562a8acef.png",
    alt: "优雅草清理器界面截图 1",
  },
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_cf6a91264bd95a8cb779c1eaccafd296.png",
    alt: "优雅草清理器界面截图 2",
  },
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_ec6a9ef52cb2b2b00e484b4dd7344373.png",
    alt: "优雅草清理器界面截图 3",
  },
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_04826135b6cf076f355eb2feeaac51a5.png",
    alt: "优雅草清理器界面截图 4",
  },
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_dd97fc905e1b842871b9147581731081.png",
    alt: "优雅草清理器界面截图 5",
  },
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_19b7bf8b0063dbd2122a28873745b002.png",
    alt: "优雅草清理器界面截图 6",
  },
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_1232941d098d922096804ecf1e375610.png",
    alt: "优雅草清理器界面截图 7",
  },
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_de1b1e53201a89956e43688f3b1bdb27.png",
    alt: "优雅草清理器界面截图 8",
  },
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_59b1782c8d10b7f1b60b51876305f4b4.png",
    alt: "优雅草清理器界面截图 9",
  },
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_1c6099e70231cb85b1da3ef11342ca4e.png",
    alt: "优雅草清理器界面截图 10",
  },
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_b27a71da4cf47b7f2f7d923152ad8be8.png",
    alt: "优雅草清理器界面截图 11",
  },
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_16e5d9cc85345838c0b588a359219d10.png",
    alt: "优雅草清理器界面截图 12",
  },
] as const;

export const CLEANER_PROMISES: { title: string; detail: string }[] = [
  { title: "干净可控", detail: "独立小巧，不是全家桶杀毒套件" },
  { title: "保留登录态", detail: "浏览器缓存默认保留 Cookies 与登录" },
  { title: "开源共建", detail: "源码公开，可审阅、可提 Issue / PR" },
];

export const CLEANER_CAPABILITIES: { title: string; items: string[] }[] = [
  {
    title: "浏览器缓存清理（核心）",
    items: [
      "支持 Google Chrome / Microsoft Edge / Mozilla Firefox / Brave / 搜狗浏览器（SogouExplorer）",
      "默认保留 Cookies 与登录状态，只清 Cache、Code Cache、GPUCache、ShaderCache 等真正占空间的缓存",
      "清理前请先关闭对应浏览器",
    ],
  },
  {
    title: "软件清理",
    items: [
      "列出全部已安装软件及已知信息（发布者、版本、路径、最近使用等）",
      "软件名称按 Windows 本地编码正确解码，避免中文名称乱码",
      "支持卸载，以及 AI 分析 / AI 联网分析",
    ],
  },
  {
    title: "插件清理",
    items: [
      "列出 Chrome / Edge / Brave / 搜狗等浏览器全部扩展",
      "支持删除扩展目录，以及 AI 分析 / AI 联网分析",
    ],
  },
  {
    title: "大文件清理",
    items: [
      "默认阈值 5 GB（可调）",
      "默认扫描桌面、文档、下载、视频等，以及 D:\\ / E:\\（若存在）",
      "可自定义扫描根目录：手动添加路径，或点击「选择目录」",
      "可关闭默认目录，仅扫描自定义根目录",
      "黑底绿字扫描日志，支持暂停 / 继续 / 停止；顶部常驻停止 / 强制停止",
      "每条结果可 AI 分析、打开位置",
    ],
  },
  {
    title: "C 盘专清",
    items: [
      "临时文件、Internet / DirectX / 开发缓存（npm、pip、NuGet 等）",
      "Windows Update / 传递优化缓存、崩溃转储",
      "疑似已卸载软件残留（对照注册表路径与软件名）",
      "逐项给出判断：建议清理 / 可清理但谨慎 / 建议保留确认后再清 / 当前无需清理 / 路径不存在",
      "顶部状态条同步提示扫描中、清理中、完成；高风险项默认不勾选，建议先 AI 分析",
    ],
  },
  {
    title: "DeepSeek 智能分析 + 联网分析",
    items: [
      "用户自备 DeepSeek API Key，支持「校验 Key」",
      "弹窗置顶可拖动；对可疑项一键 AI 研判是否可删",
      "联网分析会先检索再研判",
      "Key 以 AES-GCM 加密存本机 userData，界面脱敏显示；开源仓库不会提交任何用户 Key",
    ],
  },
];

export const CLEANER_NOTES: string[] = [
  "清理浏览器缓存前，先完全退出浏览器。",
  "删除大文件 / C 盘项不可恢复；高风险残留请先 AI 分析。",
  "软件卸载可能弹出系统卸载窗口。",
  "部分目录需管理员权限。",
  "DeepSeek Key 只存本机，勿写入代码或提交 Git。",
  "仅用于本机维护，勿用于未授权设备。",
];

export const CLEANER_VERSION_HISTORY: {
  version: string;
  date: string;
  note: string;
  current?: boolean;
}[] = [
  {
    version: "v1.0.2",
    date: "2026-12-30",
    note: "软件/插件拆分、联网分析、搜狗缓存、名称编码修复、大文件自定义目录",
    current: true,
  },
  {
    version: "v1.0.1",
    date: "2026-12-14",
    note: "C 盘专清 + DeepSeek 智能分析",
  },
  {
    version: "v1.0.0",
    date: "2026-09-14",
    note: "首发：浏览器缓存 / 无用软件 / 大文件清理",
  },
];
