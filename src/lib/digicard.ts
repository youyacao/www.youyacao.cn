/** 优雅草递个名片 · 产品页数据（内容来自项目 README） */

export const DIGICARD_PAGE_PATH = "/products/digicard" as const;

export const DIGICARD_VERSION = "1.0.4";

export const DIGICARD_RELEASE_DATE = "2026 年 10 月 19 日";

/** 微信小程序内搜索名称 */
export const DIGICARD_MP_SEARCH_NAME = "优雅草递个名片";

export const DIGICARD_SCREENSHOTS = [
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_c9818cc687d20949af5058a5b5707961.PNG",
    alt: "优雅草递个名片界面截图 1",
  },
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_a73feb177f2434b6b2f7324783801946.PNG",
    alt: "优雅草递个名片界面截图 2",
  },
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_cf674e70846683a3f7e18bfafe576a43.PNG",
    alt: "优雅草递个名片界面截图 3",
  },
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_6570ed1c32334f17d33a641d51106ef9.PNG",
    alt: "优雅草递个名片界面截图 4",
  },
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_10ac5a5b458825ca86141d0f5f0ca01a.PNG",
    alt: "优雅草递个名片界面截图 5",
  },
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_014ccf8de957451046f21573d89d0986.PNG",
    alt: "优雅草递个名片界面截图 6",
  },
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_68b5f19fba3784bfc7ac7ac89560242a.PNG",
    alt: "优雅草递个名片界面截图 7",
  },
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_ba7e880fa6bcd267a8ff5f4be2ada039.PNG",
    alt: "优雅草递个名片界面截图 8",
  },
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_8c8bdbf1b61fc4e26e9a09c53cbd3ad4.PNG",
    alt: "优雅草递个名片界面截图 9",
  },
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_ec8c2c8bd056c3621ee43edcbd0b929e.PNG",
    alt: "优雅草递个名片界面截图 10",
  },
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_d59accc46c0f13b1b0292ba10da35abb.PNG",
    alt: "优雅草递个名片界面截图 11",
  },
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_10d6fba7be65b492b45955d6524fd7c1.PNG",
    alt: "优雅草递个名片界面截图 12",
  },
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_f550c89fb32a02b090461f980bd4c6bf.PNG",
    alt: "优雅草递个名片界面截图 13",
  },
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_baeeca6c7a165e01114532df3221fbfb.PNG",
    alt: "优雅草递个名片界面截图 14",
  },
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_9732b1a23c9f05112c4b5b7468fde2df.PNG",
    alt: "优雅草递个名片界面截图 15",
  },
] as const;

export const DIGICARD_FEATURES: { title: string; detail: string }[] = [
  {
    title: "名片管理",
    detail:
      "创建多张名片，编辑个人资料、联系方式、服务内容和作品图片，支持复制、默认名片及个人额度设置。",
  },
  {
    title: "模板与主题",
    detail: "20 套免费名片模板，支持预览、切换版式和界面主题设置。名片模板不提供付费解锁。",
  },
  {
    title: "分享与海报",
    detail: "微信好友分享、朋友圈分享、小程序码及名片海报。",
  },
  {
    title: "名片夹",
    detail: "收藏名片，维护私人备注和标签，按关键词或标签查找。",
  },
  {
    title: "发现广场",
    detail: "按地区、行业和关键词浏览名片，支持申请展示、撤回及人工审核。",
  },
  {
    title: "隐私与安全",
    detail:
      "联系方式按字段控制公开范围，草稿与发布版分离，支持内容安全检测、举报和账号注销。",
  },
  {
    title: "运营后台",
    detail: "名片新增与编辑、状态管理、审核、举报处理、模板开关、额度配置和访问统计。",
  },
];

export const DIGICARD_VIP_POINTS: string[] = [
  "免费用户每张名片最多添加 5 条产品介绍，默认展示 1 条；Plus VIP 最多添加 50 条，默认展示 5 条，其余通过「查看更多」查看。",
  "可从「我的 → Plus VIP」进入购买与续费；使用服务点钱包支付。默认参考价为 20 服务点/30 天、199 服务点/365 天（1 服务点对应 1 元），不自动续费。续费从当前到期时间与开通时间中的较晚者顺延。",
  "所有模板及基础功能继续免费开放，平台永久不接入第三方广告。",
  "VIP 到期后自动恢复免费权益，不删除已有产品；超额产品可保持不变并编辑其他资料，修改产品需精简至免费额度或续费。未发布的超额草稿到期后不能新发布。",
];

export const DIGICARD_TECH_STACK: { layer: string; tech: string }[] = [
  { layer: "用户端", tech: "uni-app、Vue 3、TypeScript、Vite、uni-ui（微信小程序为主入口）" },
  { layer: "管理后台", tech: "Vue 3、TypeScript、Element Plus、Pinia、Vue Router、ECharts" },
  { layer: "服务端", tech: "PHP、ThinkPHP 8、Think ORM、LikeAdmin 扩展名片业务" },
  { layer: "数据库", tech: "MySQL（utf8mb4）" },
];
