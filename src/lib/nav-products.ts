/** 顶栏产品下拉：Lito 置顶，其余为补充入口 */
export type NavProductItem = {
  id: string;
  label: string;
  href: string;
  desc?: string;
  external?: boolean;
};

export const NAV_PRODUCTS: NavProductItem[] = [
  {
    id: "youyacao-lito",
    label: "优雅草 Lito",
    href: "/products/lito",
    desc: "轻量 Word / Excel / PPT · v1.1.0 · 最新主推",
    external: false,
  },
  {
    id: "youyacao-game-studio",
    label: "优雅草游戏工作室",
    href: "/products/game-studio",
    desc: "明日之后 · 代肝 / 训练 / 打榜",
    external: false,
  },
  {
    id: "supernatural-music",
    label: "优雅草AI音乐平台",
    href: "/products/music",
    desc: "产业工作台 v3.0.0",
    external: false,
  },
  {
    id: "youyacao-zipzip",
    label: "优雅草 ZipZip",
    href: "/products/zipzip",
    desc: "纯净无广告压缩解压 · v1.0.5",
    external: false,
  },
  {
    id: "youyacao-digicard",
    label: "优雅草递个名片",
    href: "/products/digicard",
    desc: "电子名片小程序 · 新品 v1.0.4",
    external: false,
  },
  {
    id: "youyacao-aimeigong",
    label: "优雅草AI美工平台",
    href: "/products/meigong",
    desc: "电商 AI 视觉创作 · 画布工作流",
    external: false,
  },
  {
    id: "softbid-ruanbiao",
    label: "软标网 SoftBid",
    href: "/products/softbid",
    desc: "川渝软件行业招标情报",
    external: false,
  },
  {
    id: "youyacao-renjidun",
    label: "优雅草人机盾",
    href: "/products/renjidun",
    desc: "AI 人机验证码 · 防机器人 · 一键接入",
    external: false,
  },
  {
    id: "youyacao-cleaner",
    label: "优雅草清理器",
    href: "/products/cleaner",
    desc: "缓存 / C 盘专清 / DeepSeek · v1.0.1",
    external: false,
  },
  {
    id: "writing-hub",
    label: "优雅草·写作中枢",
    href: "/products/writing-hub",
    desc: "AI 小说优化与创作辅助",
    external: false,
  },
  {
    id: "yacyer-gongxin-check",
    label: "优雅草·公信查",
    href: "/products/gongxin",
    desc: "公开信息辅助查询（PC + H5）",
    external: false,
  },
  {
    id: "youyacao-picture-viewer",
    label: "优雅草看图软件",
    href: "/products/picture-viewer",
    desc: "Windows 本地看图 v1.0.11 · 无广告",
    external: false,
  },
  {
    id: "youyacao-net-reviver",
    label: "断网急救箱",
    href: "/products/net-reviver",
    desc: "网络诊断与修复",
    external: false,
  },
  {
    id: "youyacao-process-manager",
    label: "进程管理器",
    href: "/products/process-manager",
    desc: "进程 / 端口 / 解除占用",
    external: false,
  },
  {
    id: "yeditor",
    label: "yeditor HTML 编辑器 SDK",
    href: "/products/yeditor",
    desc: "轻量富文本 SDK · 官方演示",
    external: false,
  },
  {
    id: "youyacao-md-editor",
    label: "Markdown 编辑器 SDK",
    href: "/products/md-editor",
    desc: "左侧编辑 · 右侧安全预览",
    external: false,
  },
  {
    id: "pushtool",
    label: "推流助手 PushTool",
    href: "/products/pushtool",
    desc: "解析推流地址与密钥",
    external: false,
  },
  {
    id: "all-products",
    label: "查看全部产品 →",
    href: "/products",
    desc: "进入产品大全",
    external: false,
  },
];
