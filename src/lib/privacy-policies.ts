/**
 * 各产品与官网聚合站的隐私政策文案（按产品实际数据处理方式分别说明）
 */

export type PrivacySection = {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
};

export type ProductPrivacyPolicy = {
  id: string;
  productName: string;
  productType: string;
  lastUpdated: string;
  summary: string;
  dataTags: string[];
  sections: PrivacySection[];
};

export const COMPANY_LEGAL_NAME = "成都市一颗优雅草科技有限公司";
export const PRIVACY_CONTACT_EMAIL = "422108995@qq.com";

export const SITE_PRIVACY_POLICY: ProductPrivacyPolicy = {
  id: "youyacao-software-hub",
  productName: "优雅草软件大全（www.youyacao.cn）",
  productType: "官方网站 / 产品聚合展示",
  lastUpdated: "2026-06-21",
  summary:
    "本站主要用于展示优雅草科技自研软件、提供官方下载与演示入口。不强制注册即可浏览；后台管理仅限运营人员。接入第三方访问统计以改进站点体验。",
  dataTags: ["浏览统计", "无强制注册", "不售卖个人数据"],
  sections: [
    {
      title: "1. 适用范围",
      paragraphs: [
        "本政策适用于您访问、浏览「优雅草软件大全」网站（www.youyacao.cn，下称「本站」）时，我们对信息的收集、使用与保护方式。",
        "本站各软件产品的具体数据处理规则，请参见本政策中心内对应产品的单独说明；若与本站规则不一致，以该产品单独政策为准。",
      ],
    },
    {
      title: "2. 我们收集的信息",
      bullets: [
        "访问日志：浏览器类型、访问时间、请求页面、来源 URL、IP 地址（由服务器或 CDN 自动记录，用于安全与运维）。",
        "访问统计：本站嵌入 51.la 等统计脚本，可能收集匿名化的页面浏览、设备类型、Referrer 等，用于了解访问量与热门页面。",
        "后台管理：仅授权管理员登录后台时处理账号凭据（存储于服务器本地数据库），普通访客无需注册或登录。",
        "联系我们：若您主动发送邮件或加入官方 QQ 群，我们将处理您自愿提供的联系方式与沟通内容。",
      ],
    },
    {
      title: "3. 我们如何使用信息",
      bullets: [
        "保障网站正常运行、排查故障与防范恶意访问。",
        "统计访问趋势，优化页面结构与产品展示顺序。",
        "响应您通过官方渠道提出的咨询、合作或反馈。",
        "我们不会将您的个人信息出售给第三方，也不会用于与本站服务无关的营销。",
      ],
    },
    {
      title: "4. Cookie 与本地存储",
      paragraphs: [
        "本站以内容展示为主，可能使用会话 Cookie 或本地存储以维持管理员登录状态（仅后台路径）。",
        "第三方统计服务可能使用 Cookie 或类似技术；您可通过浏览器设置限制或清除 Cookie。",
      ],
    },
    {
      title: "5. 信息共享与第三方",
      bullets: [
        "统计服务商：如 51.la，其数据处理受其自身隐私政策约束。",
        "基础设施：网站托管、CDN、备案服务商在提供服务过程中可能接触访问日志。",
        "法律要求：在法律法规要求或有权机关依法提出请求时，我们可能依法披露必要信息。",
      ],
    },
    {
      title: "6. 信息保存与安全",
      paragraphs: [
        "访问日志与统计数据按运维需要保留一定期限后删除或匿名化。",
        "我们采取合理的技术与管理措施保护服务器与数据库安全，但互联网传输无法保证绝对安全。",
      ],
    },
    {
      title: "7. 您的权利",
      bullets: [
        "您有权了解我们处理您信息的情况，并通过下文联系方式提出查询、更正或删除合理请求。",
        "若您不同意本政策，请停止访问本站；继续使用即表示您理解并同意本政策。",
      ],
    },
    {
      title: "8. 未成年人",
      paragraphs: [
        "若您为未成年人，请在监护人指导下阅读本政策并使用本站。监护人应指导未成年人谨慎提供个人信息。",
      ],
    },
    {
      title: "9. 政策更新与联系我们",
      paragraphs: [
        "我们可能适时更新本政策，更新版本将发布于本站并在文首标注生效日期。",
        `政策制定与解释主体：${COMPANY_LEGAL_NAME}。`,
        `隐私相关咨询：${PRIVACY_CONTACT_EMAIL}；官方用户交流群：929353806。`,
      ],
    },
  ],
};

export const PRODUCT_PRIVACY_POLICIES: ProductPrivacyPolicy[] = [
  SITE_PRIVACY_POLICY,
  {
    id: "softbid-ruanbiao",
    productName: "软标网 SoftBid",
    productType: "Web 平台 · 招标情报 / 会员服务",
    lastUpdated: "2026-08-27",
    summary:
      "软标网需注册/登录使用；处理账号、会员订单、收藏与订阅配置；标讯来自公开政府采购与交易平台，经采集入库；可能记录访问与操作日志以保障服务。",
    dataTags: ["账号体系", "会员订单", "订阅推送", "公开标讯", "公测"],
    sections: [
      {
        title: "1. 适用范围",
        paragraphs: [
          "本政策适用于软标网（SoftBid，官网 ruanbiao.youyacao.com）公开网站、会员服务及相关 API。",
          "制定主体：成都市一颗优雅草科技有限公司。",
        ],
      },
      {
        title: "2. 我们收集的信息",
        bullets: [
          "账号信息：注册手机号/邮箱、登录凭据、昵称等（以注册表单为准）。",
          "会员与订单：套餐选择、订单号、支付状态等（支付由合规支付渠道处理）。",
          "业务数据：收藏项目、订阅雷达配置、通知偏好等，用于提供您主动使用的功能。",
          "标讯数据：来自各级政府公开采购与公共资源交易平台的公告摘要与结构化详情，属公开信息采集，非您的私人文件。",
          "日志与安全：访问时间、IP、设备类型、操作记录，用于运维、风控与防滥用。",
        ],
      },
      {
        title: "3. 信息使用目的",
        bullets: [
          "提供标讯检索、详情、收藏、订阅推送与会员服务。",
          "处理订单、开通权益、售后与纠纷处理。",
          "保障平台安全、排查故障、改进产品体验。",
          "在法律法规允许范围内进行去标识化统计分析；数据可沉淀至优雅草大数据体系用于后续行业洞察能力（不以出售您的账号隐私为目的）。",
        ],
      },
      {
        title: "4. 信息共享与第三方",
        bullets: [
          "支付机构：完成会员支付所需的必要信息。",
          "短信/邮件等通知通道（若开通）：按您的订阅配置发送通知。",
          "基础设施：云主机、CDN、数据库服务商在运维范围内可能接触日志。",
          "除法律要求或经您同意外，不向无关第三方出售您的账号与订单信息。",
        ],
      },
      {
        title: "5. 保存与您的权利",
        bullets: [
          "账号与业务数据在提供服务所需期限内保存；您可申请更正、导出或注销账号（法律另有规定除外）。",
          "公开标讯库作为行业情报长期保存，与您的账号无绑定关系的公开数据不因个人注销而删除。",
        ],
      },
      {
        title: "6. Cookie 与统计",
        paragraphs: [
          "网站可能使用 Cookie / 本地存储维持登录与偏好；可能接入访问统计以了解流量。您可通过浏览器限制 Cookie。",
        ],
      },
      {
        title: "7. 联系我们",
        paragraphs: [`${COMPANY_LEGAL_NAME} · 422108995@qq.com · QQ 群 929353806`],
      },
    ],
  },
  {
    id: "youyacao-renjidun",
    productName: "优雅草人机盾",
    productType: "Web 平台 · AI 人机验证 / 防机器人",
    lastUpdated: "2026-10-02",
    summary:
      "人机盾为开发者提供验证码控制台、Widget/SDK 与校验 API。处理开发者账号、应用密钥与额度订单；终端用户完成滑块/点选等验证时会产生一次性验证凭证（pass_token），由接入方业务后端校验，不以收集终端用户身份信息为目的。",
    dataTags: ["开发者账号", "应用密钥", "验证凭证", "防机器人", "SDK"],
    sections: [
      {
        title: "1. 适用范围",
        paragraphs: [
          "本政策适用于优雅草人机盾（Renjidun，官网 https://renjidun.youyacao.com）控制台、嵌入式验证码组件、前端 SDK、校验 API 及相关管理后台。",
          `制定主体：${COMPANY_LEGAL_NAME}。`,
        ],
      },
      {
        title: "2. 我们收集的信息",
        bullets: [
          "开发者账号：控制台注册/登录所需的手机号、邮箱、凭据及联系信息（以注册表单为准）。",
          "应用与密钥：您创建的应用标识、site_key、服务端私钥配置信息（私钥由您自行保管于业务环境，平台侧按产品设计保存必要元数据）。",
          "额度与订单：套餐、调用额度、订单与支付状态（支付由合规渠道处理）。",
          "验证过程数据：为实现防机器人能力，验证组件可能处理挑战交互结果、一次性 pass_token、设备/浏览器环境特征及请求 IP 等，用于判定人机与防刷；不以识别真实姓名、身份证为目的。",
          "运维日志：接口调用时间、错误码、调用量统计，用于计费、风控与排障。",
        ],
      },
      {
        title: "3. 信息使用目的",
        bullets: [
          "提供人机验证服务、控制台管理、在线演示与接入文档。",
          "完成额度计费、订单履约与售后。",
          "识别与拦截自动化滥用、保障平台与接入方业务安全。",
          "改进验证体验与模型效果（可使用去标识化或聚合数据）。",
        ],
      },
      {
        title: "4. 接入方责任",
        paragraphs: [
          "将人机盾 SDK / Widget 嵌入您的网站或 App 时，您作为接入方应在自身隐私政策中向终端用户说明验证相关处理，并依法取得必要告知/同意。",
          "业务后端持私钥调用校验接口时，应妥善保管密钥，不得将私钥写入前端公开代码。",
        ],
      },
      {
        title: "5. 共享与安全",
        bullets: [
          "除法律要求、支付履约或经您同意外，不向无关第三方出售开发者账号与密钥信息。",
          "我们采取合理技术与管理措施保护服务可用性与数据安全；互联网传输无法保证绝对安全。",
        ],
      },
      {
        title: "6. 联系我们",
        paragraphs: [`${COMPANY_LEGAL_NAME} · 422108995@qq.com · QQ 群 929353806`],
      },
    ],
  },
  {
    id: "youyacao-aimeigong",
    productName: "优雅草AI美工平台",
    productType: "Web 平台 · 电商 AI 视觉创作",
    lastUpdated: "2026-10-02",
    summary:
      "AI 美工面向电商用户提供画布工作流、图片生成、对话创作与素材资产；处理账号、钱包套餐与算力订单，以及您上传的产品图/素材与生成作品；用于创作计费与服务履约。",
    dataTags: ["账号体系", "素材上传", "AI生成", "算力计费", "电商"],
    sections: [
      {
        title: "1. 适用范围",
        paragraphs: [
          "本政策适用于优雅草AI美工平台（官网 https://meigong.youyacao.com）用户端、相关 API 与运营后台所提供的服务。",
          `制定主体：${COMPANY_LEGAL_NAME}。`,
        ],
      },
      {
        title: "2. 我们收集的信息",
        bullets: [
          "账号信息：注册/登录所需的手机号、邮箱、昵称等（以表单为准）。",
          "创作内容：您上传的产品图、素材、作品，以及在画布/对话中提交的提示词与生成结果。",
          "财务信息：钱包余额、套餐充值、订单与支付状态、发票相关信息（支付由合规渠道处理）。",
          "使用日志：任务执行记录、算力扣费明细、设备/IP 与操作日志，用于计费、风控与排障。",
        ],
      },
      {
        title: "3. 信息使用目的",
        bullets: [
          "提供画布工作流、图片生成、对话创作、素材资产管理等功能。",
          "完成算力扣费、套餐履约、发票与售后。",
          "保障账号安全、防范滥用，并改进模型与产品体验（可使用去标识化或聚合数据）。",
        ],
      },
      {
        title: "4. 您的义务",
        bullets: [
          "您应保证上传素材与生成内容的使用不侵犯第三方权利，不制作违法违规内容。",
          "请勿将平台用于欺诈、仿冒品牌侵权或其他违法用途。",
        ],
      },
      {
        title: "5. 共享与安全",
        bullets: [
          "图片生成可能调用第三方 AI 供应商接口，内容在加密传输后按功能需要处理。",
          "除法律要求或支付履约外，不向无关第三方出售您的账号与作品。",
        ],
      },
      {
        title: "6. 联系我们",
        paragraphs: [`${COMPANY_LEGAL_NAME} · 422108995@qq.com · QQ 群 929353806`],
      },
    ],
  },
  {
    id: "youyacao-cleaner",
    productName: "优雅草清理器",
    productType: "Windows 本地桌面工具",
    lastUpdated: "2026-09-14",
    summary:
      "浏览器缓存、软件/扩展与大文件扫描均在本机完成；默认保留 Cookies 与登录态；无账号、无默认联网上报、不嵌入广告。",
    dataTags: ["本地清理", "保留登录态", "开源", "无账号"],
    sections: [
      {
        title: "1. 适用范围",
        paragraphs: [
          "本政策适用于「优雅草清理器」Windows 客户端（含 v1.0 及后续版本）的下载、安装与运行。",
          `制定主体：${COMPANY_LEGAL_NAME}。`,
        ],
      },
      {
        title: "2. 我们处理的信息",
        bullets: [
          "浏览器缓存目录：在您确认清理时，扫描并删除本机 Chrome / Edge / Firefox / Brave 等缓存相关目录（默认保留 Cookies、登录相关数据）。",
          "已安装软件与浏览器扩展：读取本机注册表卸载信息与扩展目录，用于展示「长期未使用」列表；卸载/删除仅在您勾选并确认后执行。",
          "大文件扫描：按您设定的阈值与目录在本机枚举文件路径与大小，供您自行决定是否删除；扫描日志展示在本地界面。",
          "部分卸载操作可能需要管理员权限，仅用于本机软件卸载，不用于上传数据。",
        ],
      },
      {
        title: "3. 我们不收集的内容",
        bullets: [
          "不上传浏览器 Cookie、登录态、浏览历史或私人文件内容至优雅草服务器。",
          "无强制账号注册，不嵌入广告或行为追踪 SDK。",
          "不静默安装无关组件；开源仓库见 gitcode.com/youyacao/youyacaocleaner。",
        ],
      },
      {
        title: "4. 使用建议",
        paragraphs: [
          "清理浏览器缓存前请先关闭对应浏览器，避免文件占用导致删除失败。删除大文件或卸载软件前请确认目标无误，重要数据请自行备份。",
        ],
      },
      {
        title: "5. 联系我们",
        paragraphs: [`${COMPANY_LEGAL_NAME} · 422108995@qq.com · QQ 群 929353806`],
      },
    ],
  },
  {
    id: "youyacao-net-reviver",
    productName: "优雅草断网急救箱（NetReviver）",
    productType: "Windows 本地桌面工具",
    lastUpdated: "2026-06-21",
    summary:
      "诊断与修复在本地完成，不上传您的网络配置；运行日志与配置备份保存在本机用户目录；部分检测需访问公网测试连通性。",
    dataTags: ["本地处理", "不上传配置", "本机日志"],
    sections: [
      {
        title: "1. 适用范围",
        paragraphs: [
          "本政策适用于您下载、安装、运行「优雅草断网急救箱」（NetReviver）Windows 客户端时，优雅草科技对信息处理的方式。",
        ],
      },
      {
        title: "2. 我们收集或处理的信息",
        bullets: [
          "本机系统与网络状态：网卡、IP 配置、DNS、Hosts、代理、Winsock/LSP 等，仅在您发起检测或修复时在本地读取与分析。",
          "运行日志：写入 %APPDATA%\\YouYaCao\\NetReviver\\logs\\，用于故障排查，默认不上传至开发者服务器。",
          "配置备份：修复前自动备份至 %APPDATA%\\YouYaCao\\NetReviver\\backup\\，仅保存在您的电脑。",
          "网络测试：检测模块可能向网关、公共 DNS 或测试 URL 发起请求以判断连通性，不涉及上传私人文件内容。",
          "管理员权限：修复操作需 UAC 提权，仅用于本机网络配置修改。",
        ],
      },
      {
        title: "3. 我们不收集的内容",
        bullets: [
          "不采集身份证号、手机号、通讯录等与功能无关的个人信息。",
          "不将 Hosts、DNS、代理设置等上传至优雅草科技服务器。",
          "不嵌入第三方广告或行为追踪 SDK。",
        ],
      },
      {
        title: "4. 信息共享",
        paragraphs: [
          "除法律法规要求外，我们不会向第三方出售或共享您的个人数据。软件无账号体系，无默认云同步。",
        ],
      },
      {
        title: "5. 您的选择与权利",
        bullets: [
          "您可拒绝管理员权限，但部分修复功能将无法使用。",
          "您可随时删除软件文件夹及 AppData 下的日志与备份。",
          "隐私疑问请联系 422108995@qq.com。",
        ],
      },
    ],
  },
  {
    id: "youyacao-process-manager",
    productName: "优雅草进程管理器",
    productType: "Windows 本地桌面工具",
    lastUpdated: "2026-06-21",
    summary:
      "进程、端口与文件占用信息仅在本地展示与处理；可选管理员权限用于解除占用；无账号、无默认联网上报。",
    dataTags: ["本地处理", "管理员权限", "无账号"],
    sections: [
      {
        title: "1. 适用范围",
        paragraphs: ["本政策适用于「优雅草进程管理器」Windows 客户端。"],
      },
      {
        title: "2. 我们处理的信息",
        bullets: [
          "进程信息：进程名、PID、CPU/内存、路径、命令行、端口等，从本机系统 API 读取并展示。",
          "文件占用：您选择文件或进程时，枚举本机句柄以定位占用来源，数据不离开本机。",
          "资源管理器右键菜单（若启用）：在注册表写入可卸载的菜单项，不涉及上传。",
        ],
      },
      {
        title: "3. 权限说明",
        paragraphs: [
          "结束进程、解除占用等功能可能需要管理员权限；权限仅用于您主动触发的本机操作。",
        ],
      },
      {
        title: "4. 数据存储与共享",
        bullets: [
          "无强制登录，默认不上传进程列表至云端。",
          "不向第三方出售您的数据。",
          "卸载或删除安装目录即可移除程序。",
        ],
      },
      {
        title: "5. 联系我们",
        paragraphs: [`${COMPANY_LEGAL_NAME} · 422108995@qq.com`],
      },
    ],
  },
  {
    id: "youyacao-picture-viewer",
    productName: "优雅草免费看图软件",
    productType: "Windows 本地桌面工具",
    lastUpdated: "2026-06-21",
    summary:
      "图片在本地打开与编辑；旋转保存写入您指定的原图文件；不读取无关目录，无广告与默认联网上报。",
    dataTags: ["本地看图", "无广告", "无账号"],
    sections: [
      {
        title: "1. 适用范围",
        paragraphs: ["本政策适用于「优雅草免费看图软件」Windows 客户端（含 v1.0.3 及后续版本）。"],
      },
      {
        title: "2. 我们访问的信息",
        bullets: [
          "您主动打开的图片与文件夹路径，仅在本地读取用于显示、翻页与旋转保存。",
          "安装时可选关联图片格式，在系统注册文件关联，不上传文件内容。",
          "单实例聚焦：再次打开图片时向已运行实例传递路径，仍在本机完成。",
        ],
      },
      {
        title: "3. 我们不收集的内容",
        bullets: [
          "不上传相册、图片内容至优雅草服务器。",
          "不嵌入广告、不静默安装无关组件。",
          "无强制账号注册。",
        ],
      },
      {
        title: "4. 本地写入",
        paragraphs: [
          "旋转并保存功能会按您的操作写入原图文件（部分格式可能不支持，以软件提示为准）。",
        ],
      },
      {
        title: "5. 联系我们",
        paragraphs: [`${COMPANY_LEGAL_NAME} · 422108995@qq.com`],
      },
    ],
  },
  {
    id: "yacyer-gongxin-check",
    productName: "优雅草·公信查",
    productType: "Web / H5 联网查询服务",
    lastUpdated: "2026-06-21",
    summary:
      "您输入的姓名、地区等查询条件会发送至自有 API 并由大模型归纳公开线索；不采集身份证号等敏感信息；PC/H5 可能接入访问统计。",
    dataTags: ["联网查询", "用户输入", "公测"],
    sections: [
      {
        title: "1. 适用范围",
        paragraphs: [
          "本政策适用于 gxcpc.youyacao.com（PC）、gxch5.youyacao.com（H5）等「公信查」前端及配套 API 服务。",
        ],
      },
      {
        title: "2. 您主动提供的信息",
        bullets: [
          "查询表单：姓名、关联地区（必填）、单位关键词（选填）等，用于公开信息检索与归纳。",
          "我们不要求也不应通过本产品收集身份证号、手机号、住址、银行卡等敏感个人信息。",
        ],
      },
      {
        title: "3. 服务端处理",
        bullets: [
          "查询请求经 gxc-api 转发至大模型服务，对公开渠道线索进行结构化归纳。",
          "服务端可能记录请求时间、接口路径、耗时、错误码等运维日志。",
          "产品定位为非官方参考工具，输出不具备身份核验法律效力。",
        ],
      },
      {
        title: "4. 访问统计与 Cookie",
        paragraphs: [
          "PC 与 H5 页面可能嵌入 51.la 等访问统计；浏览器可能存储必要的技术 Cookie。",
        ],
      },
      {
        title: "5. 保存期限与共享",
        bullets: [
          "查询内容是否在服务端长期保存，以当前版本运维策略为准；不对查询内容用于广告定向。",
          "除法律要求或经您同意外，不向无关第三方出售个人查询数据。",
          "大模型等基础设施提供商在其服务条款范围内处理请求内容。",
        ],
      },
      {
        title: "6. 公测与费用",
        paragraphs: [
          "当前为公测阶段暂未向用户收费；若后续调整收费或数据处理方式，将通过站内公告更新本政策。",
        ],
      },
      {
        title: "7. 联系我们",
        paragraphs: [`${COMPANY_LEGAL_NAME} · 422108995@qq.com`],
      },
    ],
  },
  {
    id: "writing-hub",
    productName: "优雅草·写作中枢",
    productType: "Web / 客户端 · AI 创作服务",
    lastUpdated: "2026-06-21",
    summary:
      "需注册/登录使用；您提交的小说文本、封面等会在服务端处理以提供 AI 功能；付费服务涉及订单信息。",
    dataTags: ["账号体系", "用户内容", "AI 处理", "付费"],
    sections: [
      {
        title: "1. 适用范围",
        paragraphs: ["本政策适用于 xiezuo.youyacao.com 及相关客户端提供的写作中枢服务。"],
      },
      {
        title: "2. 我们收集的信息",
        bullets: [
          "账号信息：注册手机号、邮箱或第三方登录标识、昵称等。",
          "创作内容：小说章节、封面、简介等，用于 AI 优化、诊断、检测、原创保护等功能。",
          "交易信息：订单号、支付状态、套餐类型（支付由合规渠道处理）。",
          "使用日志：功能调用、错误日志、IP 与时间戳，用于安全与服务质量。",
        ],
      },
      {
        title: "3. 信息使用目的",
        bullets: [
          "提供、维护与改进 AI 写作相关功能。",
          "账号安全、风控与纠纷处理。",
          "履行付费服务合同。",
          "在法律法规允许范围内进行匿名化统计分析。",
        ],
      },
      {
        title: "4. AI 与第三方",
        paragraphs: [
          "部分能力依赖大模型或第三方 API，文本内容可能在加密传输后由服务商按功能需要处理。",
          "支付由微信支付等合规渠道完成，支付密码由支付机构处理。",
        ],
      },
      {
        title: "5. 保存与您的权利",
        bullets: [
          "创作内容与账号数据在提供服务所需期限内保存；您可申请导出或删除账号（法律另有规定除外）。",
          "请勿上传违法侵权内容；我们有权依协议处理违规账号。",
        ],
      },
      {
        title: "6. 联系我们",
        paragraphs: [`${COMPANY_LEGAL_NAME} · 422108995@qq.com · QQ 群 929353806`],
      },
    ],
  },
  {
    id: "supernatural-music",
    productName: "优雅草·超自然AI音乐平台",
    productType: "Web / 客户端 · AI 音频服务",
    lastUpdated: "2026-06-21",
    summary:
      "您上传的音频及分析结果在服务端处理；涉及账号、订单与 AI 检测/优化；请勿上传含他人隐私或未授权作品。",
    dataTags: ["音频上传", "AI 分析", "账号", "付费"],
    sections: [
      {
        title: "1. 适用范围",
        paragraphs: ["本政策适用于 music.youyacao.com 及相关客户端。"],
      },
      {
        title: "2. 我们收集的信息",
        bullets: [
          "账号与联系信息（注册/登录所需）。",
          "音频文件及元数据：用于 AI 音乐检测、优化、工程分析等功能。",
          "分析结果与历史记录：便于您在平台内查看与管理。",
          "设备与日志信息：保障服务稳定与安全。",
          "付费与订单相关信息。",
        ],
      },
      {
        title: "3. 信息使用",
        bullets: [
          "提供音频 AI 分析与优化服务。",
          "改进产品体验（可能使用去标识化数据）。",
          "合规审核与侵权投诉处理。",
        ],
      },
      {
        title: "4. 存储与共享",
        paragraphs: [
          "音频与结果存储于自有或合规云服务器；不会在未经同意的情况下向无关第三方公开您的作品。",
        ],
      },
      {
        title: "5. 您的义务与权利",
        bullets: [
          "您应确保上传音频拥有合法权利。",
          "可申请删除账号及个人音频（法律留存要求除外）。",
        ],
      },
      {
        title: "6. 联系我们",
        paragraphs: [`${COMPANY_LEGAL_NAME} · 422108995@qq.com`],
      },
    ],
  },
  {
    id: "yeditor",
    productName: "yeditor 轻量 HTML 编辑器 SDK",
    productType: "可嵌入 Web SDK",
    lastUpdated: "2026-06-21",
    summary:
      "SDK 在浏览器本地运行；是否上传数据取决于集成方实现，优雅草科技不通过 SDK 默认收集终端用户个人信息。",
    dataTags: ["SDK", "集成方负责", "本地编辑"],
    sections: [
      {
        title: "1. 适用范围",
        paragraphs: [
          "本政策说明 yeditor SDK 被第三方集成时的隐私边界；终端用户还需阅读宿主应用的隐私政策。",
        ],
      },
      {
        title: "2. SDK 默认行为",
        bullets: [
          "在浏览器内提供富文本/HTML 编辑，内容默认保存在集成方页面或集成方指定存储中。",
          "官方演示站 yeditor.youyacao.com 若被访问，适用演示站或本站统计规则。",
          "SDK 包体不包含默认的用户追踪或广告 SDK。",
        ],
      },
      {
        title: "3. 集成方责任",
        bullets: [
          "若集成方将编辑内容上传至其服务器，由集成方作为个人信息处理者负责告知用户。",
          "若集成方配置图片上传接口，图片按集成方服务器规则处理。",
        ],
      },
      {
        title: "4. 联系我们",
        paragraphs: [`${COMPANY_LEGAL_NAME} · 422108995@qq.com`],
      },
    ],
  },
  {
    id: "youyacao-md-editor",
    productName: "优雅草 Markdown 编辑器 SDK",
    productType: "可嵌入 Web SDK",
    lastUpdated: "2026-06-21",
    summary:
      "Markdown 编辑与预览在浏览器本地完成；图片上传由集成方回调决定；官方演示站可能有访问统计。",
    dataTags: ["SDK", "本地预览", "可选上传"],
    sections: [
      {
        title: "1. 适用范围",
        paragraphs: ["本政策适用于 youyacao-md-editor SDK 及官方演示站 mdeditor.youyacao.com。"],
      },
      {
        title: "2. SDK 数据处理",
        bullets: [
          "Markdown 在浏览器内编辑，预览经本地安全渲染。",
          "图片默认可生成本地 dataURL；若集成方实现 uploadImages，则上传至集成方服务器。",
          "SDK 不默认向优雅草科技上报终端用户输入内容。",
        ],
      },
      {
        title: "3. 官方演示站",
        bullets: [
          "在线演示时，输入内容仅在当前浏览器会话中演示，我们不默认持久化存储。",
          "演示站可能接入 51.la 等访问统计。",
        ],
      },
      {
        title: "4. 联系我们",
        paragraphs: [`${COMPANY_LEGAL_NAME} · 422108995@qq.com`],
      },
    ],
  },
  {
    id: "pushtool",
    productName: "优雅草推流助手 PushTool",
    productType: "Windows 本地桌面工具",
    lastUpdated: "2026-06-21",
    summary:
      "从剪贴板或粘贴文本解析推流地址与密钥，解析在本地完成；不上传推流密钥至优雅草服务器。",
    dataTags: ["本地解析", "剪贴板", "无账号"],
    sections: [
      {
        title: "1. 适用范围",
        paragraphs: ["本政策适用于 PushTool Windows 桌面客户端。"],
      },
      {
        title: "2. 我们处理的信息",
        bullets: [
          "您粘贴的推流信息（服务器地址、串流密钥等），仅在本地解析并展示。",
          "软件不强制联网，不默认将推流密钥上传至云端。",
        ],
      },
      {
        title: "3. 安全提示",
        paragraphs: [
          "推流密钥属于敏感凭据，请勿在不可信环境分享截图；使用完毕建议清除剪贴板。",
        ],
      },
      {
        title: "4. 联系我们",
        paragraphs: [`${COMPANY_LEGAL_NAME} · 422108995@qq.com`],
      },
    ],
  },
];

export function getAllPrivacyPolicies(): ProductPrivacyPolicy[] {
  return PRODUCT_PRIVACY_POLICIES;
}

export function getPrivacyPolicyById(id: string): ProductPrivacyPolicy | undefined {
  return PRODUCT_PRIVACY_POLICIES.find((p) => p.id === id);
}

export function getPrivacyPolicyIds(): string[] {
  return PRODUCT_PRIVACY_POLICIES.map((p) => p.id);
}
