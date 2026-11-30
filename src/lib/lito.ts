/** 优雅草 Lito · 轻量办公软件产品页数据 */

export const LITO_PAGE_PATH = "/products/lito" as const;

/** 当前下载包版本（蓝奏云） */
export const LITO_VERSION = "0.1.3";

export const LITO_RELEASE_DATE = "2026 年 11 月 30 日";

export const LITO_DOWNLOAD_URL =
  "https://youyacao.lanzouq.com/iKu6G4hwvm7e" as const;

export const LITO_SCREENSHOTS = [
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_1b7ae8226b5b5a7a61df3554e6edbc3b.png",
    alt: "优雅草 Lito 界面截图 1",
  },
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_6fb9bd1b968cb217f17e3d2ef5823a47.png",
    alt: "优雅草 Lito 界面截图 2",
  },
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_33619e7a9c97e1fc7e9ea3a999b6c61b.png",
    alt: "优雅草 Lito 界面截图 3",
  },
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_bee4bf2deefea19697a3f5ec21feb10b.png",
    alt: "优雅草 Lito 界面截图 4",
  },
] as const;

export const LITO_PROMISES: { title: string; detail: string }[] = [
  { title: "不登录", detail: "打开就能改，改完写回本机" },
  { title: "不上传", detail: "文件留在手上，不经别人的云" },
  { title: "无广告", detail: "编辑时不弹推荐，不插资讯" },
];

export type LitoVersionRow = {
  version: string;
  nature: string;
  summary: string;
};

export const LITO_VERSION_TABLE: LitoVersionRow[] = [
  {
    version: "v0.0.0",
    nature: "内测",
    summary: "三件套能打开、能改、能保存，并打出安装包",
  },
  {
    version: "v0.0.1",
    nature: "内测",
    summary: "Word 排版与导出、加密表格、查找替换",
  },
  {
    version: "v0.0.2",
    nature: "内测",
    summary: "快捷键、设置、缓存位置",
  },
  {
    version: "v0.0.3",
    nature: "2026 年 11 月 30 日公开发布",
    summary: "演示文稿导出 PDF、JPG、PNG，免费文字水印，任务栏图标",
  },
];

export const LITO_CAPABILITIES: string[] = [
  "本地打开和编辑 Word、Excel、PPT，不登录、不上传、无广告",
  ".doc 打开后按段落编辑，保存为 .docx",
  ".docx 保留标题、对齐、字号、缩进、列表和简单表格，并可导出 PNG、PDF",
  ".xlsx、.xls、.csv 编辑、多工作表、行列增删、常用公式，保存为 .xlsx，当前表可导出 CSV",
  "标准加密的表格输入密码后打开，并按原密码保存",
  "Word、Excel、PPT 查找和替换；Excel 可查本表或整个工作簿",
  "快捷键可改，缓存目录可换",
  "安装时可关联格式、添加右键菜单和桌面快捷方式",
  "演示文稿可导出 PDF / JPG / PNG，可选免费斜向文字水印",
];

export const LITO_BOUNDARIES: string[] = [
  "带宏的 .docm、.pptm、.xlsm 不打开",
  "批注、修订和协同编辑不做",
  "超过大约 5 万行、300 列或 80MB 的文件会拒绝打开，避免截断还不告知",
  "Word 里较复杂的颜色、文本框、艺术字，打开后再保存不一定与原来完全一致",
  "演示文稿以改文字为主，主题背景有时显示不出来，图片和页面结构会尽量保留",
  "旧版二进制 .ppt 需先另存为 .pptx 再编辑",
];
