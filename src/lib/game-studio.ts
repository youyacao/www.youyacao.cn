/** 优雅草游戏工作室 · 产品页数据（2026-12-20 正式发布） */

export const GAME_STUDIO_PAGE_PATH = "/products/game-studio" as const;

export const GAME_STUDIO_URL = "https://game.youyacao.com" as const;

export const GAME_STUDIO_RELEASE_DATE = "2026 年 12 月 20 日";

export const GAME_STUDIO_CURRENT_GAME = "明日之后" as const;

export const GAME_STUDIO_SCREENSHOTS = [
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_aebfcd6c2527bef6a13089d1dadaa29b.png",
    alt: "优雅草游戏工作室官网截图 1",
  },
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_7a0057f2e90d24e6851c952e3fb3a74a.png",
    alt: "优雅草游戏工作室官网截图 2",
  },
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_272ccb86375bed3913b9ce59c9ec7cb2.png",
    alt: "优雅草游戏工作室官网截图 3",
  },
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_f3d30aa6712d0b68948e79bf7c83ca80.png",
    alt: "优雅草游戏工作室官网截图 4",
  },
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_08c09808d7ab7928ffe4a89e08438ebc.png",
    alt: "优雅草游戏工作室官网截图 5",
  },
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_775569caaa57a0d44754ed4a81e9b1ba.png",
    alt: "优雅草游戏工作室官网截图 6",
  },
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_6f82819469415a80359dc92eccdb03a5.png",
    alt: "优雅草游戏工作室官网截图 7",
  },
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_d890490cd0c57986094c17c25cf510bb.png",
    alt: "优雅草游戏工作室官网截图 8",
  },
] as const;

export const GAME_STUDIO_PROMISES: { title: string; detail: string }[] = [
  { title: "企业化交付", detail: "选服下单、进度报备、验收评价全程可跟" },
  { title: "PC / H5 同站", detail: "电脑与手机共用 game.youyacao.com" },
  { title: "卓伊凡领衔", detail: "优雅草科技旗下工作室，2026-12-20 正式发布" },
];

export const GAME_STUDIO_SERVICES: { title: string; detail: string }[] = [
  { title: "代肝托管", detail: "按套餐推进日常与目标任务，进度可截图报备" },
  { title: "训练指导", detail: "围绕玩法与操作做专项训练，适合想自己上手的玩家" },
  { title: "打榜冲分", detail: "面向排名与积分目标的冲分服务" },
  { title: "巅峰赛专项", detail: "巅峰赛与争霸赛相关的专项安排" },
];

export const GAME_STUDIO_FEATURES: { title: string; items: string[] }[] = [
  {
    title: "官网与登录",
    items: [
      "首页幻灯可进入为什么需要代肝、全国争霸赛介绍、服务费用、登录和关于我们",
      "默认手机号短信注册 / 登录，登录页可切换演示登录",
      "电脑浏览器和手机 H5 都访问 https://game.youyacao.com，无需单独部署手机站",
    ],
  },
  {
    title: "老板工作台",
    items: [
      "选服、下单、支付宝支付、进度查看、验收评价、售后、自助开票",
      "明日之后服务器已入库 863 个，工作台支持搜索",
      "服务目录共 4 类服务、24 个套餐",
      "流程：选服务器 → 选服务 → 选套餐 → 填写角色 → 报价支付 → 工作人员接单 / 截图报备 → 老板验收评价",
    ],
  },
  {
    title: "管理后台",
    items: [
      "工作人员登记、订单分配、进度更新",
      "老板前端只开放下单与订单跟踪；工作人员由管理后台登记和分配",
    ],
  },
];

export const GAME_STUDIO_FLOW: string[] = [
  "选择服务器",
  "选择服务与套餐",
  "填写角色信息并报价支付",
  "工作人员接单并截图报备进度",
  "老板验收、评价，必要时走售后或自助开票",
];
