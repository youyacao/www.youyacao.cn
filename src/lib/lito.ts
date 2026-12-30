/** 优雅草 Lito · 轻量办公软件产品页数据（v1.1.0） */

export const LITO_PAGE_PATH = "/products/lito" as const;

export const LITO_VERSION = "1.1.0";

export const LITO_RELEASE_DATE = "2026 年 12 月 30 日";

export const LITO_SETUP_FILENAME = "YouyacaoLito-Setup-1.1.0.exe" as const;

/** 蓝奏云下载 */
export const LITO_DOWNLOAD_LANZOU_URL =
  "https://youyacao.lanzouq.com/icZai4l8zzrg" as const;

/** 百度网盘下载 */
export const LITO_DOWNLOAD_BAIDU_URL =
  "https://pan.baidu.com/s/1f_IhJrpQ9oELe_n8gFN_XA?pwd=hrn9" as const;

export const LITO_DOWNLOAD_BAIDU_PWD = "hrn9" as const;

/** @deprecated 兼容旧引用，默认指向蓝奏云 */
export const LITO_DOWNLOAD_URL = LITO_DOWNLOAD_LANZOU_URL;

export const LITO_DOWNLOADS = [
  {
    id: "lanzou",
    label: "蓝奏云",
    href: LITO_DOWNLOAD_LANZOU_URL,
    note: "官方安装包直链",
  },
  {
    id: "baidu",
    label: "百度网盘",
    href: LITO_DOWNLOAD_BAIDU_URL,
    note: `提取码 ${LITO_DOWNLOAD_BAIDU_PWD}`,
  },
] as const;

export const LITO_SCREENSHOTS = [
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_8d01cf36c33ea2f24d47b7009077876d.png",
    alt: "优雅草 Lito 界面截图 1",
  },
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_53acf12593c317ff75ae627feb8a85a0.png",
    alt: "优雅草 Lito 界面截图 2",
  },
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_d418e49d856f431f89f5797abe0d4f19.png",
    alt: "优雅草 Lito 界面截图 3",
  },
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_f7a3d377d67082c49b95b7567c0c7841.png",
    alt: "优雅草 Lito 界面截图 4",
  },
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_63b216239f724a54965ed8b412729258.png",
    alt: "优雅草 Lito 界面截图 5",
  },
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_43318093bad7305cf3500ac0dd827758.png",
    alt: "优雅草 Lito 界面截图 6",
  },
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_417514f208a008b5696d63e66a3616f4.png",
    alt: "优雅草 Lito 界面截图 7",
  },
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_b8599abded3d97b7b96894401b16f967.png",
    alt: "优雅草 Lito 界面截图 8",
  },
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_b131c2b4179871ad95d0b0cd1b746933.png",
    alt: "优雅草 Lito 界面截图 9",
  },
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_07ce6e9b9c96a54ec576f9b99436b84b.png",
    alt: "优雅草 Lito 界面截图 10",
  },
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_a92e68c66935c805ca5dbf2ba572c911.png",
    alt: "优雅草 Lito 界面截图 11",
  },
] as const;

export const LITO_PROMISES: { title: string; detail: string }[] = [
  { title: "纯本地", detail: "不联网、不上传、不登录" },
  { title: "轻便", detail: "启动快，只做打开和编辑" },
  { title: "无广告", detail: "不弹窗、不推荐、不捆绑" },
];

export const LITO_COMPARE_ROWS: {
  feature: string;
  office: string;
  wps: string;
  lito: string;
}[] = [
  { feature: "云端", office: "有", wps: "有", lito: "无" },
  { feature: "广告", office: "无（付费）", wps: "有", lito: "无" },
  { feature: "账号", office: "需要", wps: "需要", lito: "不需要" },
  { feature: "轻便", office: "重", wps: "中", lito: "轻" },
  { feature: "本地文件", office: "支持", wps: "支持", lito: "支持" },
];

export const LITO_CAPABILITIES: { title: string; items: string[] }[] = [
  {
    title: "文字（.doc / .docx）",
    items: [
      "打开 .doc 和 .docx。.docx 保留标题、段落、加粗、列表和简单表格",
      "可以插入表格；在表格里可上下插入行、左右插入列，也可删除行、列或整张表",
      ".doc 打开后按段落编辑；保存写成 .docx，不会把新格式写回原来的 .doc",
      "粘贴文字或图片，也可以打印",
    ],
  },
  {
    title: "表格（.xlsx / .xls / .csv）",
    items: [
      "编辑单元格，插入或删除行列；多个工作表可改名、添加和删除",
      "计算 = 开头的加减乘除，以及 SUM、AVERAGE、MIN、MAX、COUNT、ROUND、ABS",
      "选中格子后按 +、−、*、/ 或点工具栏按钮，再拖过要计算的格子，Enter 完成；Ctrl 可再加一片；函数下拉默认求和",
      "选区右下角可拖动：Ctrl 原样复制；不按 Ctrl 时数字按序列增加，公式行列号跟着移动",
      "打开后保留黑框、粗体、斜体、下划线、删除线、文字颜色、文字背景、字号、字体、对齐、换行、列宽、行高和合并单元格",
      "选中几格后可加外框或每格各自有框；线型含实线、虚线、粗线、点线、双线",
      "复制、剪切、粘贴表格区域；当前表可导出 CSV；保存一律写成 .xlsx",
    ],
  },
  {
    title: "演示（.ppt / .pptx）",
    items: [
      "按页修改已有文字，版式、图片、主题色和背景图尽量原样留下",
      "添加或删除幻灯片，添加文本框",
      ".ppt 和 .pptx 都可打开；旧版 .ppt 保存写成 .pptx，不覆盖原文件",
      "可导出 PDF、JPG、PNG；导出前可预览当前页；水印可选单行/多行，默认倾斜 30 度也可自填",
      "打开 Word、Excel、PPT 时，任务栏使用各自的图标",
    ],
  },
];

export const LITO_BOUNDARIES: string[] = [
  "带宏的 .docm、.pptm、.xlsm",
  "批注、修订、加密文档、协同编辑",
  "云同步、账号、广告",
  "Word 里较复杂的颜色、文本框、艺术字，打开后再保存不一定和原来完全一致",
  "表格里不会计算的公式会显示原公式并在保存时原样留下；插入或删除行列不会改写公式引用",
  "Word 超过 80MB 会拒绝打开；表格与演示可更大（单份约 2GB 上限），超大约 10 万行或 200 列的部分不显示",
  "演示文稿以改文字为主；主题背景有时显示不出来，图片和页面结构会尽量保留",
];

export const LITO_SHORTCUTS: { action: string; keys: string }[] = [
  { action: "打开", keys: "Ctrl+O" },
  { action: "保存", keys: "Ctrl+S" },
  { action: "另存为", keys: "Ctrl+Shift+S" },
  { action: "撤销 / 重做", keys: "Ctrl+Z / Ctrl+Y" },
  { action: "查找 / 替换", keys: "Ctrl+F / Ctrl+H" },
];
