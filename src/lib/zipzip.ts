/** 优雅草 ZipZip · 产品页数据（v1.0.5） */

export const ZIPZIP_PAGE_PATH = "/products/zipzip" as const;

export const ZIPZIP_VERSION = "1.0.5";

export const ZIPZIP_RELEASE_DATE = "2026 年 11 月 6 日";

export const ZIPZIP_DOWNLOAD_URL =
  "https://youyacao.lanzouq.com/iOjBL4hwm2ad" as const;

export const ZIPZIP_SOURCE_REPOS = [
  { label: "GitCode", href: "https://gitcode.com/youyacao/zipzip" },
  { label: "GitHub", href: "https://github.com/youyacao/zipzip" },
] as const;

export const ZIPZIP_SCREENSHOTS = [
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_4bff6c1cf15fcab9612734e218c3eccd.png",
    alt: "优雅草 ZipZip 界面截图 1",
  },
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_96d711ca1dd974e20339c1bb74918c1a.png",
    alt: "优雅草 ZipZip 界面截图 2",
  },
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_7a0c134dd9ef5cf3e278eb4e618e3d4b.png",
    alt: "优雅草 ZipZip 界面截图 3",
  },
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_26134ca8936d4022ffd0663b90f3b71f.png",
    alt: "优雅草 ZipZip 界面截图 4",
  },
  {
    src: "https://qiniudoccun.youyacao.com//youyacaodoc_17dc345fb4e3541fc2e0d768690436c2.png",
    alt: "优雅草 ZipZip 界面截图 5",
  },
] as const;

export const ZIPZIP_CAPABILITIES: { capability: string; status: string }[] = [
  { capability: "创建 ZIP", status: "可以。默认是速度和体积比较均衡的一档" },
  { capability: "ZIP 加密", status: "可以。有密码时使用 WinZip AES-256" },
  { capability: "解压 ZIP", status: "可以，包括普通 ZIP 和 AES 加密 ZIP" },
  { capability: "解压 RAR", status: "可以，包括常见的 RAR 包" },
  {
    capability: "解压 7z、TAR、GZ、BZ2、XZ",
    status: "可以。这些格式能打开、预览和解压",
  },
  {
    capability: "创建 RAR",
    status: "不做。RAR 是专有格式，生成 RAR 需要 RARLAB 官方授权",
  },
  {
    capability: "压缩包预览",
    status: "打开后先看文件列表，再决定全解还是只解勾选的文件",
  },
  {
    capability: "拖拽",
    status: "文件拖进窗口进入待压缩列表；单个压缩包拖进来会直接打开",
  },
  {
    capability: "批量",
    status: "多个文件打成一个 ZIP；多个压缩包可以一起解压",
  },
  {
    capability: "改 ZIP",
    status: "往现有 ZIP 里加文件，或从里面删除勾选的文件",
  },
  {
    capability: "进度",
    status: "进度条、速度、剩余时间。压缩和解压时窗口不会卡死，可以取消",
  },
  {
    capability: "冲突",
    status: "解压时如果目标已有同名文件，可以询问、覆盖或跳过",
  },
  {
    capability: "右键",
    status: "第一次启动写入当前用户的资源管理器右键菜单，不需要管理员",
  },
  { capability: "中文界面", status: "全中文" },
];

export const ZIPZIP_PROMISES: { title: string; detail: string }[] = [
  {
    title: "无广告",
    detail: "没有开屏、弹窗、横幅和资讯页",
  },
  {
    title: "纯净",
    detail: "安装不捆绑，不改浏览器主页，退出后不留后台进程",
  },
  {
    title: "免费",
    detail: "ZIP 压缩解压、AES-256 加密、RAR 解压都不设会员墙",
  },
];

export const ZIPZIP_ROADMAP: string[] = [
  "创建 RAR。等有官方授权组件再接，不自己造一个不兼容的文件",
  "分卷压缩",
  "在软件里直接预览图片和文档（现在双击会先解到临时目录再用系统默认程序打开）",
  "7z、TAR、GZ 的创建（现在这些格式只能解）",
];

export const ZIPZIP_CLI: { cmd: string; behavior: string }[] = [
  { cmd: "无参数", behavior: "打开主窗口" },
  {
    cmd: "--open",
    behavior: "打开压缩包并预览；若不是压缩包则放进待压缩列表",
  },
  { cmd: "--compress", behavior: "带着文件打开主窗口，并弹出加密压缩对话框" },
  {
    cmd: "--quick-compress",
    behavior: "按当前默认压缩档，直接在旁边生成 ZIP，不加密",
  },
  { cmd: "--extract-here", behavior: "解压到压缩包所在文件夹，同名文件覆盖" },
  { cmd: "--extract-to", behavior: "解压到同名文件夹" },
  { cmd: "--help", behavior: "打开关于窗口" },
];
