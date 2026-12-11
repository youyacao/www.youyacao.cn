/** 顶栏产品下拉：AI 音乐置顶，其余为补充入口 */
export type NavProductItem = {
  id: string;
  label: string;
  href: string;
  desc?: string;
  external?: boolean;
};

export const NAV_PRODUCTS: NavProductItem[] = [
  {
    id: "supernatural-music",
    label: "优雅草AI音乐平台",
    href: "/products/music",
    desc: "产业工作台 v3.0.0 · 最新主推",
    external: false,
  },
  {
    id: "youyacao-lito",
    label: "优雅草 Lito",
    href: "/products/lito",
    desc: "轻量 Word / Excel / PPT · v1.0.6",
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
    href: "https://meigong.youyacao.com",
    desc: "电商 AI 视觉创作 · 画布工作流",
    external: true,
  },
  {
    id: "softbid-ruanbiao",
    label: "软标网 SoftBid",
    href: "https://ruanbiao.youyacao.com",
    desc: "川渝软件行业招标情报",
    external: true,
  },
  {
    id: "youyacao-renjidun",
    label: "优雅草人机盾",
    href: "https://renjidun.youyacao.com",
    desc: "AI 人机验证码 · 防机器人 · 一键接入",
    external: true,
  },
  {
    id: "youyacao-cleaner",
    label: "优雅草清理器",
    href: "https://youyacao.lanzouq.com/ivVks48fwfyj",
    desc: "Windows 缓存 / 插件 / 大文件清理",
    external: true,
  },
  {
    id: "writing-hub",
    label: "优雅草·写作中枢",
    href: "https://xiezuo.youyacao.com",
    desc: "AI 小说优化与创作辅助",
    external: true,
  },
  {
    id: "yacyer-gongxin-check",
    label: "优雅草·公信查",
    href: "https://gxcpc.youyacao.com",
    desc: "公开信息辅助查询（PC）",
    external: true,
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
    href: "https://youyacao.lanzouq.com/iQlXu3ry78wh",
    desc: "网络诊断与修复",
    external: true,
  },
  {
    id: "youyacao-process-manager",
    label: "进程管理器",
    href: "https://youyacao.lanzouq.com/imOtj3qot6rg",
    desc: "进程 / 端口 / 解除占用",
    external: true,
  },
  {
    id: "all-products",
    label: "查看全部产品 →",
    href: "/products",
    desc: "进入产品大全",
    external: false,
  },
];
