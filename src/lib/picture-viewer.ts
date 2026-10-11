/** 优雅草看图软件 · 产品页数据（内容来自 youyacaopicture README） */

export const PICTURE_VIEWER_PAGE_PATH = "/products/picture-viewer" as const;

export const PICTURE_VIEWER_VERSION = "1.0.11";

export const PICTURE_VIEWER_SCREENSHOTS = [
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_43233f83477ce0088a58c2b47e8bb7a0.png",
    alt: "优雅草看图软件界面截图 1",
  },
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_38517745c467b70d5961f86fc73d126e.png",
    alt: "优雅草看图软件界面截图 2",
  },
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_b8efc790b6a660b74757ae56987b5a49.png",
    alt: "优雅草看图软件界面截图 3",
  },
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_8417027f6a8639b704a3904bbec7546d.png",
    alt: "优雅草看图软件界面截图 4",
  },
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_1626add0f86296c2509e8856a37caf49.png",
    alt: "优雅草看图软件界面截图 5",
  },
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_f47bcc4ff82dcd3442ddb02a388cfd3f.png",
    alt: "优雅草看图软件界面截图 6",
  },
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_8ee4701942c4b18404d879cd1ae6de0e.png",
    alt: "优雅草看图软件界面截图 7",
  },
] as const;

export const PICTURE_VIEWER_FEATURES: { capability: string; detail: string }[] = [
  { capability: "常见格式", detail: "PNG、JPG / JPEG、GIF、WebP、BMP、ICO、SVG、AVIF、TIFF、PDF 等" },
  { capability: "打开方式", detail: "打开单张文件、打开整个文件夹、拖放文件到窗口" },
  { capability: "浏览", detail: "同目录下上一张 / 下一张（按钮或 ← / → 方向键）" },
  { capability: "旋转", detail: "左转 / 右转 90°，保存到原图（切换图片、关闭窗口或退出时写入）" },
  { capability: "裁剪", detail: "拖动裁剪框手动裁剪并另存" },
  { capability: "水印", detail: "文字（单/多行）或图片水印；角度 / 透明度可调" },
  { capability: "压缩", detail: "按目标宽高压缩并另存（默认原尺寸一半）" },
  { capability: "批量压缩", detail: "多选文件按比例批量压缩；资源管理器右键可用" },
  { capability: "格式转换", detail: "JPG / PNG 等互转，及转为 PDF（原格式不可选）" },
  { capability: "打印", detail: "打印选项、打印预览、系统打印对话框" },
  { capability: "显示", detail: "适应窗口、实际大小、滚轮缩放、拖拽平移（放大后）" },
  { capability: "单实例", detail: "已运行时再次打开文件，会在当前窗口中打开并聚焦" },
  { capability: "安装包", detail: "NSIS 安装向导，支持卸载；安装时可选择关联常见图片 / PDF 格式" },
];

export type ChangelogEntry = {
  version: string;
  date: string;
  items: string[];
};

export const PICTURE_VIEWER_CHANGELOG: ChangelogEntry[] = [
  {
    version: "v1.0.10",
    date: "2026 年 10 月 9 日",
    items: [
      "PDF 专用图标：关联后桌面 / 资源管理器中的 PDF 显示红色 PDF 小图标。",
      "底部链接：「优雅草软件大全」可点击打开官网。",
    ],
  },
  {
    version: "v1.0.9",
    date: "2026 年 10 月 9 日",
    items: [
      "裁剪：手动调整裁剪框后另存裁剪结果（Ctrl+Shift+C）。",
      "水印：文字（单行/多行）或图片水印；默认斜 45°、透明度 30%；可平铺或居中（Ctrl+Shift+W）。",
    ],
  },
  {
    version: "v1.0.8",
    date: "2026 年 10 月 9 日",
    items: [
      "压缩扩展：PDF / SVG / ICO 等也可压缩；PDF 按缩放比例另存。",
      "打印修复：打开系统打印机对话框并真实发送打印任务；修复预览图不显示。",
    ],
  },
  {
    version: "v1.0.7",
    date: "2026 年 9 月 30 日",
    items: [
      "批量压缩：工具栏 / 菜单（Ctrl+Shift+M）可添加多张图片统一压缩；支持同目录 _compressed 或指定输出文件夹。",
      "资源管理器右键：多选图片后右键「用优雅草看图批量压缩」，直接进入批量处理。",
    ],
  },
  {
    version: "v1.0.6",
    date: "2026 年 9 月 30 日",
    items: [
      "新图标：使用 ico.png 作为程序 / 任务栏 / 安装后图标。",
      "格式转换：JPG / PNG 等可快捷转换为 PNG、JPG、WEBP、BMP、GIF、PDF（原格式不可选）。",
      "打印：打印选项（横向、彩色、份数）+ 打印预览 + 系统打印对话框。",
    ],
  },
  {
    version: "v1.0.4",
    date: "2026 年 8 月 1 日",
    items: [
      "图片压缩：点击「压缩」（Ctrl+M），默认目标尺寸为原图一半，可自定义宽高后另存压缩文件。",
      "PDF 与更多格式：支持打开查看 PDF；扩展 AVIF、TIFF、JFIF 等；安装关联同步增加这些格式。",
      "修复旋转关闭不保存：旋转后直接退出 / 关闭软件也会写入原图（不再必须先切换下一张）。",
    ],
  },
  {
    version: "v1.0.3",
    date: "2026 年 6 月 21 日",
    items: [
      "方向键切换图片：支持键盘 ← / → 在同目录内快速切换上一张、下一张（工具栏按钮与菜单同步可用）。",
      "图片旋转并保存原图：新增左转 90° / 右转 90°（Ctrl+L / Ctrl+R），旋转会写入原图文件；切换图片或关闭窗口时自动保存累计旋转（SVG 暂不支持写入）。",
      "品牌图标：fav.png → icon.ico 用于程序 / 任务栏 / 安装包；logo.png 用于安装向导与软件底部品牌展示。",
      "安装体验：中英文双语用户协议（HTML）、安装完成后可选关联常见图片格式、控制面板显示发布者「成都市一颗优雅草科技有限公司」。",
    ],
  },
  {
    version: "v1.0.0",
    date: "首次发布",
    items: [
      "基础看图：PNG / JPG / GIF / WebP / BMP 等格式，文件夹浏览、拖放打开、适应窗口、缩放平移。",
      "NSIS 安装包，无广告，可卸载。",
    ],
  },
];

export const PICTURE_VIEWER_FAQ: { q: string; a: string }[] = [
  {
    q: "双击图片没有用这个软件打开？",
    a: "请在系统「默认应用」中为对应扩展名选择本软件；或通过右键「打开方式」选择并勾选「始终使用此应用」。",
  },
  {
    q: "杀毒软件或 SmartScreen 提示？",
    a: "未做代码签名的安装包在部分环境下会提示；可做 Windows 代码签名以减少误报。请确认下载来自官方蓝奏云或本站公示链接。",
  },
];
