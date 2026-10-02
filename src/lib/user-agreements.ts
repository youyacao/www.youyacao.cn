/**
 * 各产品用户注册/使用协议（与隐私政策分产品对应）
 */

export type AgreementSection = {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
};

export type ProductUserAgreement = {
  id: string;
  productName: string;
  productType: string;
  lastUpdated: string;
  summary: string;
  sections: AgreementSection[];
};

export const COMPANY_LEGAL_NAME = "成都市一颗优雅草科技有限公司";
export const AGREEMENT_CONTACT_EMAIL = "422108995@qq.com";

const commonClosing = (product: string): AgreementSection => ({
  title: "联系与适用",
  paragraphs: [
    `本协议由 ${COMPANY_LEGAL_NAME} 制定并解释，适用于「${product}」。`,
    `咨询邮箱：${AGREEMENT_CONTACT_EMAIL}；官方用户交流群：929353806。`,
    "我们可能更新本协议，更新后将在本站或产品内公示；继续使用即视为接受更新后的条款。",
  ],
});

export const USER_AGREEMENTS: ProductUserAgreement[] = [
  {
    id: "youyacao-software-hub",
    productName: "优雅草软件大全（www.youyacao.cn）",
    productType: "官方网站",
    lastUpdated: "2026-08-27",
    summary: "浏览本站即表示您同意遵守法律法规，仅通过官方渠道获取软件，不传播恶意内容。",
    sections: [
      {
        title: "1. 接受条款",
        paragraphs: [
          "欢迎使用优雅草软件大全。访问或使用本站，即表示您已阅读并同意本注册/使用协议及相关隐私政策。",
        ],
      },
      {
        title: "2. 服务说明",
        bullets: [
          "本站展示优雅草科技自研软件的介绍、下载与演示入口。",
          "普通浏览无需注册；后台管理仅供授权人员。",
          "各软件另有独立用户协议与隐私政策，请在下载或使用前阅读。",
        ],
      },
      {
        title: "3. 用户行为规范",
        bullets: [
          "不得利用本站从事违法违规活动或攻击、爬取干扰服务。",
          "不得篡改、反向工程本站前端用于非法目的。",
          "下载软件请使用本站或产品官方公示的链接，谨防仿冒站点。",
        ],
      },
      {
        title: "4. 知识产权",
        paragraphs: [
          "本站页面、品牌标识与文案归优雅草科技或权利人所有；开源产品以对应开源许可为准。",
        ],
      },
      commonClosing("优雅草软件大全"),
    ],
  },
  {
    id: "softbid-ruanbiao",
    productName: "软标网 SoftBid",
    productType: "Web 平台 · 招标情报",
    lastUpdated: "2026-08-27",
    summary:
      "注册即成为软标网用户；须提供真实信息，遵守会员与订阅规则，合法使用公开标讯情报，不得用于违法用途。",
    sections: [
      {
        title: "1. 协议范围",
        paragraphs: [
          "本协议适用于您注册、登录、使用软标网（ruanbiao.youyacao.com）及会员、订阅等相关服务。",
        ],
      },
      {
        title: "2. 账号注册与安全",
        bullets: [
          "您应提供真实、准确的注册信息，并妥善保管账号密码。",
          "因您自身保管不善导致的损失，由您自行承担。",
          "我们发现违规或安全风险时，有权限制、冻结或注销账号。",
        ],
      },
      {
        title: "3. 服务内容与会员",
        bullets: [
          "平台提供川渝软件与 IT 相关公开标讯的检索、详情、收藏与订阅等功能（以页面展示为准）。",
          "部分功能需开通会员或付费套餐；费用、权益与有效期以订购页公示为准。",
          "公测期间功能可能调整，已购权益按届时说明执行。",
        ],
      },
      {
        title: "4. 合法使用与禁止行为",
        bullets: [
          "标讯来源于公开渠道，仅供商业决策参考，不构成投资、投标或法律意见。",
          "禁止批量爬取、转售平台数据、破解会员权限或干扰采集与服务。",
          "禁止利用平台从事欺诈、围标串标或其他违法活动。",
        ],
      },
      {
        title: "5. 免责声明",
        paragraphs: [
          "公开公告可能存在延迟、遗漏或上游变更；请以官方政府采购与交易平台原文为准。",
          "因不可抗力、上游接口限制、网络故障等导致的服务中断，我们将尽力恢复，但不承担间接损失赔偿责任（法律另有强制规定除外）。",
        ],
      },
      commonClosing("软标网 SoftBid"),
    ],
  },
  {
    id: "youyacao-renjidun",
    productName: "优雅草人机盾",
    productType: "Web 平台 · AI 人机验证",
    lastUpdated: "2026-10-02",
    summary:
      "注册控制台即表示同意本协议；须合法使用验证码服务防机器人滥用，妥善保管应用密钥，不得用于违法或绕过他人安全机制。",
    sections: [
      {
        title: "1. 协议范围",
        paragraphs: [
          "本协议适用于您注册、登录、使用优雅草人机盾（https://renjidun.youyacao.com）控制台、SDK/Widget、校验 API 及相关服务。",
        ],
      },
      {
        title: "2. 账号与密钥",
        bullets: [
          "您应提供真实注册信息并妥善保管账号与应用私钥。",
          "私钥仅用于您的业务服务端校验，不得泄露或写入公开前端。",
          "因密钥泄露导致的损失由您自行承担。",
        ],
      },
      {
        title: "3. 服务内容",
        bullets: [
          "提供人机验证（如滑块、点选）、控制台应用管理、额度/订单、接入文档与演示（以控制台展示为准）。",
          "接入流程：控制台创建应用获取 site_key → 配置私钥 → 业务页嵌入 SDK → 后端校验 pass_token。",
          "支持面向业务系统的一键/快速接入能力，具体以控制台「文档 / 接入」说明为准。",
        ],
      },
      {
        title: "4. 合法使用",
        bullets: [
          "仅可将服务用于保护您合法运营的网站或应用，防止机器人滥用。",
          "禁止利用本服务攻击、绕过第三方安全系统或从事违法活动。",
          "禁止恶意刷量、破解校验逻辑或干扰平台稳定运行。",
        ],
      },
      {
        title: "5. 免责声明",
        paragraphs: [
          "验证结果受网络与终端环境等因素影响，不保证拦截全部自动化访问；您应结合业务风控综合施策。",
          "因不可抗力、上游依赖或您自身集成错误导致的服务异常，我们将尽力协助排查，但不承担间接损失（法律另有强制规定除外）。",
        ],
      },
      commonClosing("优雅草人机盾"),
    ],
  },
  {
    id: "youyacao-aimeigong",
    productName: "优雅草AI美工平台",
    productType: "Web 平台 · 电商 AI 视觉创作",
    lastUpdated: "2026-10-02",
    summary:
      "注册使用即表示同意本协议；须对上传素材享有合法权利，遵守算力与套餐规则，不得用于违法或侵权内容。",
    sections: [
      {
        title: "1. 协议范围",
        paragraphs: [
          "本协议适用于您注册、登录、使用优雅草AI美工平台（https://meigong.youyacao.com）及钱包、套餐、画布与生成相关服务。",
        ],
      },
      {
        title: "2. 账号与内容",
        bullets: [
          "您应提供真实注册信息并妥善保管账号。",
          "您对上传的产品图、素材及生成作品保证拥有合法权利或授权。",
          "禁止上传或生成违法、色情、侵权或侵害他人权益的内容。",
        ],
      },
      {
        title: "3. 服务与计费",
        bullets: [
          "平台提供画布工作流、图片生成、对话创作、素材资产与算力计费等功能（以页面展示为准）。",
          "算力与套餐一经消耗或开通，虚拟服务一般不支持无理由退款（法律另有强制规定除外）。",
          "费用、额度与有效期以订购页公示为准。",
        ],
      },
      {
        title: "4. AI 输出说明",
        paragraphs: [
          "AI 生成结果仅供创作参考，不保证达到特定商业效果；您应自行复核后再用于电商发布。",
        ],
      },
      {
        title: "5. 禁止行为",
        bullets: [
          "禁止滥用接口刷量、破解计费或干扰服务。",
          "禁止利用平台批量生成仿冒知名品牌侵权物料。",
        ],
      },
      commonClosing("优雅草AI美工平台"),
    ],
  },
  {
    id: "youyacao-cleaner",
    productName: "优雅草清理器",
    productType: "Windows 桌面软件",
    lastUpdated: "2026-09-14",
    summary:
      "免费开源清理工具；安装与使用即表示同意本协议。清理、卸载与删除操作由您确认，风险自负。",
    sections: [
      {
        title: "1. 许可授予",
        paragraphs: [
          "优雅草科技授予您非独占、不可转让的个人使用许可，用于在您的 Windows 设备上安装与运行本软件。软件按开源方式发布，欢迎通过官方仓库共建。",
        ],
      },
      {
        title: "2. 操作确认与风险",
        bullets: [
          "缓存清理、软件/扩展卸载、大文件删除均需您主动勾选并确认；请仔细核对待删目标。",
          "删除文件与卸载软件不可轻易恢复，重要数据请事先备份。",
          "清理浏览器前请关闭对应浏览器；部分操作可能需要管理员权限。",
        ],
      },
      {
        title: "3. 限制",
        bullets: [
          "不得用于二次打包捆绑广告、恶意软件或伪造开发者信息。",
          "请仅通过官方渠道（软件大全 / 蓝奏云 / 开源仓库）下载。",
        ],
      },
      {
        title: "4. 免责",
        paragraphs: [
          "软件按「现状」提供。因误删、权限不足、文件占用或环境差异导致的数据损失或功能异常，请结合系统还原与备份自行处理（法律另有强制规定除外）。",
        ],
      },
      commonClosing("优雅草清理器"),
    ],
  },
  {
    id: "yacyer-gongxin-check",
    productName: "优雅草·公信查",
    productType: "Web / H5 查询工具",
    lastUpdated: "2026-08-27",
    summary: "使用公信查即表示您理解其为非官方参考工具，查询结果不具身份核验法律效力。",
    sections: [
      {
        title: "1. 服务性质",
        paragraphs: [
          "公信查为非官方、民间参考型公开信息辅助工具，不对接内部组织人事系统，不替代官方认定。",
        ],
      },
      {
        title: "2. 使用规则",
        bullets: [
          "请勿输入身份证号等敏感个人信息；仅提交必要的姓名与地区等查询条件。",
          "请勿利用本服务从事骚扰、诽谤、诈骗或侵犯他人权益的行为。",
          "重要结论请通过人社、组织部门等官方渠道核实。",
        ],
      },
      {
        title: "3. 公测与费用",
        paragraphs: [
          "当前公测暂未收费；未来可能收取少量费用，收费前将另行公示。",
        ],
      },
      commonClosing("优雅草·公信查"),
    ],
  },
  {
    id: "writing-hub",
    productName: "优雅草·写作中枢",
    productType: "AI 创作平台",
    lastUpdated: "2026-08-27",
    summary: "注册使用写作中枢须遵守账号与付费规则，并对上传创作内容享有合法权利。",
    sections: [
      {
        title: "1. 账号与内容",
        bullets: [
          "您对上传的小说文本、封面等保证拥有合法权利，不侵犯第三方权益。",
          "禁止上传违法、色情、侵权或含他人隐私的内容。",
          "付费功能以订单页约定为准，虚拟服务一经开通一般不支持无理由退款（法律另有规定除外）。",
        ],
      },
      {
        title: "2. AI 输出",
        paragraphs: [
          "AI 优化与检测结果仅供参考，不保证达到特定商业或发表结果；您应自行复核后再使用。",
        ],
      },
      commonClosing("优雅草·写作中枢"),
    ],
  },
  {
    id: "supernatural-music",
    productName: "优雅草·超自然AI音乐平台",
    productType: "AI 音频平台",
    lastUpdated: "2026-08-27",
    summary: "上传音频须保证合法权利；AI 分析结果仅供参考。",
    sections: [
      {
        title: "1. 用户义务",
        bullets: [
          "您应确保对上传音频拥有著作权或合法授权。",
          "禁止利用平台传播侵权或违法音频。",
        ],
      },
      {
        title: "2. 服务说明",
        paragraphs: [
          "检测与优化结果为技术参考，不构成法律或合规结论；付费权益以订购页为准。",
        ],
      },
      commonClosing("优雅草·超自然AI音乐平台"),
    ],
  },
  {
    id: "youyacao-picture-viewer",
    productName: "优雅草免费看图软件",
    productType: "Windows 桌面软件",
    lastUpdated: "2026-08-27",
    summary: "免费软件，安装即表示同意许可条款；请仅通过官方渠道下载。",
    sections: [
      {
        title: "1. 许可授予",
        paragraphs: [
          "优雅草科技授予您非独占、不可转让的个人使用许可，用于在您的 Windows 设备上安装与运行本软件。",
        ],
      },
      {
        title: "2. 限制",
        bullets: [
          "不得用于破解、二次打包捆绑广告或恶意软件。",
          "不得删除版权声明或伪造开发者信息。",
        ],
      },
      {
        title: "3. 免责",
        paragraphs: [
          "软件按「现状」提供；旋转保存等操作会写入您的文件，请自行备份重要图片。",
        ],
      },
      commonClosing("优雅草免费看图软件"),
    ],
  },
  {
    id: "youyacao-net-reviver",
    productName: "优雅草断网急救箱",
    productType: "Windows 桌面软件",
    lastUpdated: "2026-08-27",
    summary: "使用前须同意用户协议并提权；修复操作由您手动确认，风险自负。",
    sections: [
      {
        title: "1. 管理员权限",
        paragraphs: [
          "网络修复需管理员权限；您理解并同意在确认提示后允许软件修改本机网络相关配置。",
        ],
      },
      {
        title: "2. 操作确认",
        bullets: [
          "一键处理前会二次确认；请仔细阅读提示。",
          "建议在修复前了解 Hosts、DNS、Winsock 等操作含义。",
        ],
      },
      {
        title: "3. 免责",
        paragraphs: [
          "因环境差异或误操作导致的网络异常，请结合系统还原点或备份恢复；软件按现状提供。",
        ],
      },
      commonClosing("优雅草断网急救箱"),
    ],
  },
  {
    id: "youyacao-process-manager",
    productName: "优雅草进程管理器",
    productType: "Windows 桌面软件",
    lastUpdated: "2026-08-27",
    summary: "结束进程与解除占用具有风险，请谨慎操作并确认目标进程。",
    sections: [
      {
        title: "1. 使用许可",
        paragraphs: ["授予个人非独占许可，用于本机进程查看与管理。"],
      },
      {
        title: "2. 风险提示",
        bullets: [
          "结束系统关键进程可能导致不稳定。",
          "解除文件占用需管理员权限，请确认后再操作。",
        ],
      },
      commonClosing("优雅草进程管理器"),
    ],
  },
  {
    id: "yeditor",
    productName: "yeditor 轻量 HTML 编辑器 SDK",
    productType: "开发者 SDK",
    lastUpdated: "2026-08-27",
    summary: "使用 SDK 须遵守开源/商业授权条款；集成方对终端用户负责。",
    sections: [
      {
        title: "1. 授权",
        paragraphs: [
          "请遵循项目随附的开源许可或商业永久授权约定；商业授权以正版授权官网公示为准。",
        ],
      },
      {
        title: "2. 集成责任",
        paragraphs: [
          "将 SDK 嵌入产品时，您应向终端用户提供隐私政策与用户协议，并合法处理其内容。",
        ],
      },
      commonClosing("yeditor"),
    ],
  },
  {
    id: "youyacao-md-editor",
    productName: "优雅草 Markdown 编辑器 SDK",
    productType: "开发者 SDK",
    lastUpdated: "2026-08-27",
    summary: "免费开源与商业授权规则与 yeditor 同系；集成方须合规告知终端用户。",
    sections: [
      {
        title: "1. 授权与集成",
        bullets: [
          "开源使用须遵守项目许可文件。",
          "商业永久授权以官方公示价格与正版验证为准。",
          "uploadImages 等回调由集成方实现并承担数据处理责任。",
        ],
      },
      commonClosing("优雅草 Markdown 编辑器 SDK"),
    ],
  },
  {
    id: "pushtool",
    productName: "优雅草推流助手 PushTool",
    productType: "Windows 桌面软件",
    lastUpdated: "2026-08-27",
    summary: "本地解析推流信息；请妥善保管推流密钥，勿在不可信环境泄露。",
    sections: [
      {
        title: "1. 使用许可",
        paragraphs: ["授予个人非独占许可，用于本机解析推流地址与密钥。"],
      },
      {
        title: "2. 安全提示",
        paragraphs: [
          "推流密钥属于敏感凭据；使用完毕建议清除剪贴板，勿截图传播。",
        ],
      },
      commonClosing("优雅草推流助手"),
    ],
  },
];

export function getAllUserAgreements(): ProductUserAgreement[] {
  return USER_AGREEMENTS;
}

export function getUserAgreementById(id: string): ProductUserAgreement | undefined {
  return USER_AGREEMENTS.find((a) => a.id === id);
}

export function getUserAgreementIds(): string[] {
  return USER_AGREEMENTS.map((a) => a.id);
}
