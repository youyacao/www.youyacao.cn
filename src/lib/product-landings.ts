/** 此前缺少独立介绍页的 C 端产品落地页数据 */

export type ProductLandingCta = {
  label: string;
  href: string;
  external?: boolean;
};

export type ProductLanding = {
  slug: string;
  privacyId: string;
  name: string;
  breadcrumb: string;
  title: string;
  description: string;
  eyebrow: string;
  lead: string;
  intro?: string[];
  footnote?: string;
  primaryCta: ProductLandingCta;
  extraCtas?: ProductLandingCta[];
  promises: { title: string; detail: string }[];
  features: { title: string; items: string[] }[];
  screenshots?: { src: string; alt: string }[];
};

export const PRODUCT_LANDINGS: ProductLanding[] = [
  {
    slug: "meigong",
    privacyId: "youyacao-aimeigong",
    name: "优雅草AI美工平台",
    breadcrumb: "AI 美工",
    title: "优雅草AI美工平台 - 优雅草软件大全",
    description:
      "优雅草AI美工平台：面向电商的 AI 视觉创作。画布工作流、图片生成、对话创作、素材资产管理与算力计费。官网 meigong.youyacao.com。",
    eyebrow: "Web · 电商 AI 视觉创作",
    lead: "面向电商卖家与运营：主图、详情物料、广告图一站式出图。画布工作流可编排，素材与作品统一管理，按算力计费。",
    intro: [
      "优雅草AI美工平台把出图、改图、管素材和算账收进同一套工作流。做主图、测款、出广告物料时，可以在画布里编排，用对话与生成能力出图，再把作品沉淀进资产库。",
      "适合日常上新、活动改图、多店铺复用模板的团队。少切工具、成本可控；钱包套餐按算力计费。",
    ],
    footnote: "官网 https://meigong.youyacao.com · 成都市一颗优雅草科技有限公司",
    primaryCta: {
      label: "打开 AI 美工平台",
      href: "https://meigong.youyacao.com",
      external: true,
    },
    promises: [
      { title: "电商场景", detail: "主图、广告物料与改款测图" },
      { title: "画布工作流", detail: "模板可复用，少切工具" },
      { title: "算力计费", detail: "钱包套餐，成本可控" },
    ],
    features: [
      {
        title: "能做什么",
        items: [
          "画布工作流编排（主图、广告物料等模板）",
          "图片生成与对话创作",
          "素材 / 产品 / 作品资产管理",
          "钱包套餐与算力计费",
        ],
      },
      {
        title: "适合谁用",
        items: [
          "电商卖家与运营：上新改图、活动物料",
          "多店铺团队：模板复用、资产统一管理",
        ],
      },
    ],
  },
  {
    slug: "softbid",
    privacyId: "softbid-ruanbiao",
    name: "软标网 SoftBid",
    breadcrumb: "软标网",
    title: "软标网 SoftBid - 优雅草软件大全",
    description:
      "软标网 SoftBid：川渝软件与信息技术服务业垂直招标情报。采购意向、招标公告、中标成交、合同公示；收藏、项目雷达与会员服务。",
    eyebrow: "Web · 川渝软件行业招标情报 · 公测",
    lead: "统一采集政府采购与公共资源交易平台上的软件与 IT 类标讯，按行业、地区、预算筛选，支持收藏、项目雷达订阅与会员服务。",
    intro: [
      "软标网面向四川省与重庆市软件与信息技术服务业。帮助软件企业、系统集成商与业主单位发现项目、跟踪竞品、把握采购节奏。",
      "标讯覆盖采购意向、招标公告、中标成交与合同公示；约 15 分钟增量同步。数据沉淀至优雅草大数据。当前为公测。",
    ],
    footnote: "公测地址 https://ruanbiao.youyacao.com",
    primaryCta: {
      label: "打开软标网",
      href: "https://ruanbiao.youyacao.com",
      external: true,
    },
    promises: [
      { title: "行业聚焦", detail: "四川 / 重庆软件与 IT 服务业" },
      { title: "全链路标讯", detail: "意向、公告、中标、合同公示" },
      { title: "订阅雷达", detail: "收藏详情与项目雷达推送" },
    ],
    features: [
      {
        title: "能做什么",
        items: [
          "采集采购意向、招标公告、中标成交、合同公示",
          "按行业 / 地区 / 预算筛选",
          "收藏、项目雷达订阅推送与会员服务",
          "数据沉淀至优雅草大数据",
        ],
      },
    ],
    screenshots: [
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
    ],
  },
  {
    slug: "renjidun",
    privacyId: "youyacao-renjidun",
    name: "优雅草人机盾",
    breadcrumb: "人机盾",
    title: "优雅草人机盾 - 优雅草软件大全",
    description:
      "优雅草人机盾 Renjidun：AI 人机验证与防机器人。控制台、嵌入式 Widget、前端 SDK 与服务端校验 API。",
    eyebrow: "Web · AI 人机验证 · 防机器人",
    lead: "提供控制台、嵌入式验证码 Widget、前端 SDK 与服务端校验 API。支持滑块、点选等人机验证，帮助业务拦截机器人滥用。",
    intro: [
      "优雅草人机盾是面向网站与应用的 AI 人机验证平台。开发者在控制台创建应用、获取 site_key，配置私钥后即可在业务页接入 SDK / Widget。",
      "后端通过 pass_token 校验验证结果。请勿将私钥写入公开前端。接入方须自行向终端用户履行告知义务。",
    ],
    footnote: "官网 https://renjidun.youyacao.com",
    primaryCta: {
      label: "打开人机盾控制台",
      href: "https://renjidun.youyacao.com",
      external: true,
    },
    promises: [
      { title: "一键接入", detail: "控制台创建应用获取 site_key" },
      { title: "多种挑战", detail: "滑块、点选等人机验证" },
      { title: "服务端校验", detail: "后端通过 pass_token 核验" },
    ],
    features: [
      {
        title: "接入方式",
        items: [
          "控制台创建应用并配置密钥",
          "业务页 mount 前端 SDK / Widget",
          "后端使用私钥校验 pass_token",
          "请勿将私钥写入公开前端",
        ],
      },
    ],
  },
  {
    slug: "net-reviver",
    privacyId: "youyacao-net-reviver",
    name: "优雅草断网急救箱",
    breadcrumb: "断网急救箱",
    title: "优雅草断网急救箱 - 优雅草软件大全",
    description:
      "优雅草断网急救箱 NetReviver v1.0.0：Windows 便携绿色版网络诊断与修复。一键检测网卡、DNS、Hosts、代理、Winsock 等。",
    eyebrow: "Windows · 绿色便携 · v1.0.0 · 一键诊断，网络即通",
    lead: "面向普通用户与 IT 运维的网络诊断修复工具。检测网卡 / DHCP、DNS、Hosts、系统代理、Winsock / LSP、延迟与连通性；确认后可修复，修复前自动备份。",
    intro: [
      "断网急救箱（NetReviver v1.0.0）口号是「一键诊断，网络即通」。解压即用的绿色便携版，自包含单文件 exe。",
      "诊断与修复在本机完成，运行日志与配置备份保存在本机。部分连通性检测会访问网关或公共测试地址，但不会把网络配置上传到优雅草服务器。",
    ],
    footnote: "解压即用、自包含单文件 exe · 全程本地，不上传网络配置",
    primaryCta: {
      label: "免费下载",
      href: "https://youyacao.lanzouq.com/iQlXu3ry78wh",
      external: true,
    },
    promises: [
      { title: "绿色便携", detail: "解压即用，无需安装全家桶" },
      { title: "先备份再修", detail: "修复前自动备份本机配置" },
      { title: "本地处理", detail: "不上传 Hosts / DNS / 代理设置" },
    ],
    features: [
      {
        title: "检测与修复",
        items: [
          "网卡 / DHCP、DNS 测速与优化",
          "Hosts 劫持、系统代理、Winsock / LSP",
          "延迟与上网连通性检测",
          "确认后修复 DNS、Hosts、代理等项",
        ],
      },
    ],
  },
  {
    slug: "process-manager",
    privacyId: "youyacao-process-manager",
    name: "优雅草进程管理器",
    breadcrumb: "进程管理器",
    title: "优雅草进程管理器 - 优雅草软件大全",
    description:
      "优雅草进程管理器：Windows 10/11 免费单机进程、端口与文件占用排查工具。",
    eyebrow: "Windows 10/11 x64 · 免费 · v0.1.0",
    lead: "列表查看进程名、PID、CPU、内存、端口与路径，支持实时搜索与自动刷新；可结束异常进程，并按进程或文件解除占用。",
    intro: [
      "进程管理器是 Windows 10/11（x64）免费单机工具，面向开发者与运维日常排障。进程、端口、路径在本机展示，默认不上报进程列表。",
      "结束进程或解除占用可能需要管理员权限。请勿结束不了解的系统关键进程。可选写入资源管理器右键菜单。",
    ],
    footnote: "Inno Setup 安装包 · 面向开发者与运维日常排障",
    primaryCta: {
      label: "免费下载",
      href: "https://youyacao.lanzouq.com/imOtj3qot6rg",
      external: true,
    },
    promises: [
      { title: "本机查看", detail: "进程、端口与路径一目了然" },
      { title: "解除占用", detail: "按进程或按文件定位占用" },
      { title: "可选右键", detail: "可写入资源管理器右键菜单" },
    ],
    features: [
      {
        title: "能做什么",
        items: [
          "实时搜索与自动刷新进程列表",
          "展示 TCP / UDP 与网络连接",
          "结束异常进程（请勿结束不了解的系统关键进程）",
          "解除占用可能需要管理员权限",
        ],
      },
    ],
  },
  {
    slug: "gongxin",
    privacyId: "yacyer-gongxin-check",
    name: "优雅草·公信查",
    breadcrumb: "公信查",
    title: "优雅草·公信查 - 优雅草软件大全",
    description:
      "优雅草·公信查：非官方公开信息辅助查询，协助防诈与招考公开信息参考。PC 与 H5 可用，当前公测暂未收费。",
    eyebrow: "Web · PC + H5 · 公测 · 非官方参考",
    lead: "协助防范冒充公职人员等诈骗，对已公开的政务与媒体线索做归纳提示；在合规前提下提供招考与编制结构等公开层面的检索路径说明。重要结论请以官方渠道为准。",
    intro: [
      "优雅草·公信查是非官方、民间参考的公开信息辅助查询，提供 PC 网页版与手机 H5。当前公测暂未收费。",
      "输出不具备身份核验或官方证明效力。请勿提交身份证号等敏感个人信息。重要事项请以政务与招考官方渠道为准。",
    ],
    footnote: "PC https://gxcpc.youyacao.com · H5 https://gxch5.youyacao.com",
    primaryCta: {
      label: "打开 PC 网页版",
      href: "https://gxcpc.youyacao.com",
      external: true,
    },
    extraCtas: [
      {
        label: "打开手机 H5",
        href: "https://gxch5.youyacao.com",
        external: true,
      },
    ],
    promises: [
      { title: "防诈参考", detail: "公开线索归纳，非身份核验" },
      { title: "招考参考", detail: "公开编制与招考路径说明" },
      { title: "公测免费", detail: "当前公测暂未收费" },
    ],
    features: [
      {
        title: "使用说明",
        items: [
          "输出不具备身份核验或官方证明效力",
          "请勿提交身份证号等敏感个人信息",
          "重要事项请以政务与招考官方渠道为准",
        ],
      },
    ],
  },
  {
    slug: "writing-hub",
    privacyId: "writing-hub",
    name: "优雅草·写作中枢",
    breadcrumb: "写作中枢",
    title: "优雅草·写作中枢 - 优雅草软件大全",
    description:
      "优雅草·写作中枢：AI 小说优化、开篇诊断、AI 成分检测、封面简介检测与原创保护。",
    eyebrow: "Web / 客户端 · AI 写作辅助",
    lead: "面向网文与内容创作者：AI 小说优化、开篇 6000 字诊断、AI 成分检测、封面简介检测与原创保护。",
    intro: [
      "写作中枢面向小说与内容创作者，提供 AI 优化、开篇诊断、成分检测、封面简介检测与原创保护。通常需要注册登录；您提交的文本与封面会在服务端处理。",
      "付费功能涉及订单与支付。使用前请阅读隐私政策与用户协议。",
    ],
    footnote: "官网 https://xiezuo.youyacao.com",
    primaryCta: {
      label: "打开写作中枢",
      href: "https://xiezuo.youyacao.com",
      external: true,
    },
    promises: [
      { title: "开篇诊断", detail: "开篇 6000 字问题提示" },
      { title: "成分检测", detail: "AI 成分与封面简介检测" },
      { title: "原创保护", detail: "辅助保护原创内容" },
    ],
    features: [
      {
        title: "主要能力",
        items: [
          "AI 小说优化",
          "开篇 6000 字诊断",
          "AI 成分检测",
          "封面简介检测",
          "原创保护",
        ],
      },
    ],
  },
  {
    slug: "yeditor",
    privacyId: "yeditor",
    name: "yeditor 轻量 HTML 编辑器 SDK",
    breadcrumb: "yeditor",
    title: "yeditor 轻量 HTML 编辑器 SDK - 优雅草软件大全",
    description:
      "yeditor：优雅草科技轻量 HTML 富文本编辑器 SDK，便于集成到 Web 与创作应用。",
    eyebrow: "Web SDK · 轻量 · 开箱即用",
    lead: "轻量级 HTML 富文本编辑器 SDK，便于集成到各类 Web 与创作应用中。默认在浏览器本地编辑，是否上传内容由集成方决定。",
    intro: [
      "yeditor 是优雅草科技推出的轻量 HTML 富文本编辑器 SDK，便于嵌入网站、后台与创作应用。",
      "SDK 默认在浏览器本地编辑。优雅草不通过 SDK 默认收集终端用户个人信息；是否上传编辑内容由集成方实现。官方演示站仅供体验。",
    ],
    footnote: "官方演示 https://yeditor.youyacao.com",
    primaryCta: {
      label: "打开官方演示",
      href: "https://yeditor.youyacao.com",
      external: true,
    },
    promises: [
      { title: "轻量", detail: "便于嵌入现有页面" },
      { title: "HTML 富文本", detail: "面向创作与内容编辑" },
      { title: "集成方可控", detail: "上传与账号由宿主应用实现" },
    ],
    features: [
      {
        title: "适合谁用",
        items: [
          "需要在网站或后台嵌入 HTML 编辑能力的团队",
          "希望默认本地编辑、自行决定是否上传的集成方",
        ],
      },
    ],
  },
  {
    slug: "md-editor",
    privacyId: "youyacao-md-editor",
    name: "优雅草 Markdown 编辑器 SDK",
    breadcrumb: "Markdown 编辑器",
    title: "优雅草 Markdown 编辑器 SDK - 优雅草软件大全",
    description:
      "youyacao-md-editor：轻量可嵌入 Markdown 编辑器 SDK。左侧编辑、右侧安全预览，支持图片上传与零构建集成。",
    eyebrow: "Web SDK · Markdown · 开源 · 零依赖",
    lead: "左侧 textarea 编辑、右侧实时安全预览。支持工具栏命令、单张 / 多张图片上传、光标与选区保持、编辑 / 预览滚动同步。仅需引入 dist 下 CSS 与 UMD JS。",
    intro: [
      "优雅草 Markdown 编辑器 SDK（youyacao-md-editor）与 yeditor 同系，方向是轻量、开箱即用。预览走 HTML 转义与 URL 白名单，降低不安全内容直接渲染的风险。",
      "编辑与预览默认在浏览器本地完成；图片上传由集成方回调决定。官方在线演示见 mdeditor.youyacao.com。",
    ],
    footnote: "官方演示 https://mdeditor.youyacao.com/",
    primaryCta: {
      label: "打开官方演示",
      href: "https://mdeditor.youyacao.com/",
      external: true,
    },
    promises: [
      { title: "实时预览", detail: "HTML 转义与 URL 白名单" },
      { title: "零构建", detail: "引入 CSS 与 UMD JS 即可" },
      { title: "开源", detail: "与 yeditor 同系轻量方向" },
    ],
    features: [
      {
        title: "能力要点",
        items: [
          "工具栏命令与选区保持",
          "单张 / 多张图片上传（由集成方回调决定）",
          "编辑与预览滚动同步",
        ],
      },
    ],
  },
  {
    slug: "pushtool",
    privacyId: "pushtool",
    name: "优雅草推流助手 PushTool",
    breadcrumb: "推流助手",
    title: "优雅草推流助手 PushTool - 优雅草软件大全",
    description:
      "优雅草推流助手 PushTool：从抖音直播推流信息中解析标准推流地址与密钥，供 OBS 等软件填写。",
    eyebrow: "Windows · 桌面工具 · 本地解析",
    lead: "从抖音直播 / 直播伴侣复制的推流信息中解析标准推流地址与密钥，供 OBS 等推流软件快速填写，减少出错。",
    intro: [
      "推流助手 PushTool 是 Windows 桌面工具。从直播伴侣复制推流信息后，在本工具中解析标准推流地址与密钥，再填入 OBS 等软件。",
      "解析在本地完成，不默认把推流密钥上传到优雅草服务器。推流密钥属于敏感凭据，使用完毕建议清除剪贴板。",
    ],
    footnote: "推流密钥属于敏感凭据，请勿在不可信环境截图或分享",
    primaryCta: {
      label: "下载 PushTool 1.0.0",
      href: "https://download.youyacao.com/PushTool1.0.0.zip",
      external: true,
    },
    promises: [
      { title: "本地解析", detail: "不默认上传推流密钥" },
      { title: "对接 OBS", detail: "解析标准地址与密钥" },
      { title: "无账号", detail: "打开即用" },
    ],
    features: [
      {
        title: "使用提示",
        items: [
          "从直播伴侣复制推流信息后在本工具中解析",
          "将解析结果填入 OBS 等推流软件",
          "使用完毕建议清除剪贴板中的密钥",
        ],
      },
    ],
  },
];

export function getProductLanding(slug: string): ProductLanding | undefined {
  return PRODUCT_LANDINGS.find((item) => item.slug === slug);
}
