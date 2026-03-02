# 优雅草软件大全 www.youyacao.cn

**优雅草科技官方 C 端软件生态入口** —— 本官网是优雅草科技面向个人用户（C 端）打造的产品聚合平台与品牌信任入口，未来将作为公司所有 C 端软件的官方下载、更新与导航中枢。

### 代码仓库

| 平台 | 地址 |
|------|------|
| **Gitee** | https://gitee.com/youyacao/www.youyacao.cn |
| **GitHub** | https://github.com/youyacao/www.youyacao.cn |
| **GitCode** | https://gitcode.com/youyacao/www.youyacao.cn |

## 项目定位

- **生态入口**：本站是优雅草科技 C 端软件生态的统一入口，用户可在此发现、下载并跳转至各产品官网。
- **品牌信任**：仅收录优雅草科技自研或官方授权产品，不做采集站、不挂第三方软件、不堆砌流量，坚持纯净、原创、长期维护。
- **长期规划**：随公司产品线扩展，新发布的 C 端软件将陆续接入本站，形成「一个官网、全系产品」的体验。

## 技术栈

- **框架**: Next.js 14 (App Router)
- **样式**: Tailwind CSS
- **语言**: TypeScript

## 功能特性

- 🏠 **首页**：品牌介绍、精选产品、分类概览、品牌理念
- 📦 **产品大全**：软件分类、平台筛选、产品卡片与跳转链接
- 📄 **关于我们**：平台说明、安全说明、更新机制
- 🔧 **后台管理**：底部文字内容管理（`/admin`）

## 本地开发环境与运行

### 环境要求

- **Node.js**：建议 v18.x 或 v20.x（LTS）。可用 `node -v` 查看版本。
- **包管理器**：npm（随 Node 安装）、yarn 或 pnpm 任选其一。

### 步骤一：克隆与安装

```bash
# 克隆仓库（若尚未克隆，任选其一）
git clone https://gitee.com/youyacao/www.youyacao.cn.git
# 或 git clone https://github.com/youyacao/www.youyacao.cn.git
# 或 git clone https://gitcode.com/youyacao/www.youyacao.cn.git
cd www.youyacao.cn

# 安装依赖（使用 npm）
npm install
```

若使用 **yarn** 或 **pnpm**：

```bash
yarn install
# 或
pnpm install
```

### 步骤二：本地运行

```bash
# 启动开发服务器（默认端口 3000）
npm run dev
```

浏览器访问：**http://localhost:3000**

- 首页：http://localhost:3000  
- 产品大全：http://localhost:3000/products  
- 关于我们：http://localhost:3000/about  
- 后台管理：http://localhost:3000/admin（需使用默认或配置的账号密码登录）

### 本地环境变量（可选）

在项目根目录新建 `.env.local`（不会提交到 Git），用于覆盖默认配置：

```bash
# 后台管理员账号（不设置则使用默认 admin / youyacao2025）
ADMIN_USERNAME=admin
ADMIN_PASSWORD=你的密码
```

修改后需重启 `npm run dev` 生效。

### 本地常用命令

| 命令 | 说明 |
|------|------|
| `npm run dev` | 开发模式，支持热更新，默认 http://localhost:3000 |
| `npm run build` | 生产构建，输出到 `.next` |
| `npm run start` | 运行已构建的生产包（需先执行 `npm run build`） |
| `npm run lint` | 执行 ESLint 检查 |

### 常见问题

- **端口被占用**：可指定端口运行，如 `npm run dev -- -p 3001`。  
- **依赖安装失败**：尝试切换镜像（如 `npm config set registry https://registry.npmmirror.com`）或删除 `node_modules` 后重新 `npm install`。  
- **后台保存失败**：确认在「已登录」状态下操作；本地开发时 `src/data/footer.json` 需有写权限。

---

## 服务端部署与运行

以下以 Linux 服务器为例，介绍如何构建、运行并对外提供访问。

### 环境要求

- **Node.js**：v18.x 或 v20.x（建议用 nvm 或官方二进制安装）。  
- **运行用户**：建议使用非 root 用户运行应用，并保证对项目目录及 `src/data` 有读写权限。

---

### 手动启动本项目的完整流程（逐步说明）

下面按顺序说明在服务端**从零到能访问**的每一步在做什么，便于排查问题或不用 PM2 时手动跑通。

| 步骤 | 命令或操作 | 说明 |
|------|------------|------|
| 1 | `cd /www/wwwroot/www.youyacao.cn` | 进入项目根目录（路径按你服务器实际修改）。所有后续命令都在此目录下执行。 |
| 2 | `git clone https://gitee.com/youyacao/www.youyacao.cn.git .` | 克隆仓库到当前目录（若已有代码可跳过）。最后的 `.` 表示克隆到当前目录而非新建子目录。 |
| 3 | `npm install` | 根据 `package.json` 安装依赖到 `node_modules`。必须执行成功，否则没有 `next` 可执行文件。 |
| 4 | `npm run build` | 执行 Next.js 生产构建，生成 `.next` 目录（服务端渲染与静态资源）。**未执行此步则 `next start` 会立刻退出。** |
| 5 | （可选）在项目根目录创建 `.env.local`，写入 `ADMIN_USERNAME=admin`、`ADMIN_PASSWORD=你的密码` | 配置后台管理员账号；不配置则使用默认账号密码。 |
| 6 | `NODE_ENV=production PORT=8080 node node_modules/.bin/next start` | 以生产模式启动 Next，监听本机 8080 端口。进程需常驻；关掉终端或 Ctrl+C 会停止服务。 |
| 7 | 在 Nginx 中为该站点配置反向代理，目标 `http://127.0.0.1:8080` | 让外网通过 80/443 访问时，请求被转发到本机 8080，由 Next 进程响应，而不是 Nginx 直接读网站根目录里的文件。 |

**手动启动单条命令示例（在项目根目录执行）：**

```bash
cd /www/wwwroot/www.youyacao.cn
NODE_ENV=production PORT=8080 node node_modules/.bin/next start
```

终端出现 `✓ Ready in xxx ms` 且无报错，表示 Next 已在本地 8080 端口监听。此时：

- **仅在本机**可访问：`curl http://localhost:8080` 或浏览器访问 `http://服务器内网IP:8080`。
- **外网用域名访问**：必须在该域名的 Nginx 配置里添加反向代理到 `http://127.0.0.1:8080`，否则浏览器访问域名时仍是 Nginx 直接读网站根目录（例如返回根目录下的 `index.html`），不会走到 Next。

---

### 为什么访问到的是根目录的 index.html？真正处理请求的是谁？

- **现象**：在宝塔里把站点根目录设为 `/www/wwwroot/www.youyacao.cn` 后，用域名访问，打开的是该目录下的 **index.html**。
- **原因**：未配置反向代理时，Nginx 会把该站点当作**静态网站**：收到请求后直接在根目录里找文件（如 index.html）并返回，**请求没有转发到 Next（8080）**。
- **正确方式**：本应用是 **Next.js 服务端应用**，应由 **Next 进程**根据 `.next/` 中的构建结果在内存中渲染页面，没有“一个固定的首页 html 文件”。因此需要在 Nginx 中为该站点配置 **反向代理**，将 `location /` 的请求转发到 `http://127.0.0.1:8080`。配置成功后，访问域名时由 Nginx 转发到 Next，返回的才是本项目首页。
- **总结**：运行目录应填**项目根目录**（如 `/www/wwwroot/www.youyacao.cn`），不能填 `.next`；真正“处理访问”的是 **Next 进程（监听 8080）**，Nginx 只做转发，不直接读项目里的某个 html。

---

### 步骤一：上传代码并安装依赖

```bash
# 进入项目目录（按实际路径修改）
cd /path/to/www.youyacao.cn

# 安装生产依赖（建议使用 npm ci 保证与 lock 一致）
npm ci
# 若无 package-lock.json，则用
# npm install
```

**说明**：`npm ci` 根据 `package-lock.json` 安装依赖，保证环境一致；执行后项目下会出现 `node_modules` 和可执行文件 `node_modules/.bin/next`。

### 步骤二：生产构建

```bash
npm run build
```

**说明**：执行 Next.js 生产构建，在项目根目录生成 `.next` 目录（包含服务端与前端构建产物）。未执行此步就运行 `next start` 会报错或立即退出。

### 步骤三：配置环境变量

在项目根目录创建 `.env.local`，**生产环境务必修改后台密码**：

```bash
# 后台管理员（生产环境务必修改）
ADMIN_USERNAME=admin
ADMIN_PASSWORD=你的强密码
```

**说明**：应用启动时会读取该文件；使用 PM2 时也可在 `ecosystem.config.js` 的 `env` 中直接写 `ADMIN_USERNAME`、`ADMIN_PASSWORD`。

### 步骤四：运行方式

#### 方式 A：直接运行（适合临时或简单部署）

```bash
# 前台运行（关闭终端会停止服务）；本项目 npm start 默认端口 8080
npm start

# 指定端口（若 8080 被占用）
PORT=8081 npm start
```

**说明**：进程在前台运行，关掉终端或 Ctrl+C 即停止；仅本机或同机 Nginx 反代后可被外网访问。

#### 方式 B：使用 PM2（推荐，便于守护进程与重启）

```bash
# 安装 PM2（若未安装）
npm install -g pm2

# 在项目根目录下启动（启动文件用 next 可执行文件，见上方「手动启动」）
NODE_ENV=production PORT=8080 pm2 start node_modules/.bin/next --name "youyacao-web" -- start
pm2 save
pm2 startup
```

**说明**：`node_modules/.bin/next` 为项目内 Next 可执行文件；`-- start` 为传入参数；`PORT=8080` 需与 Nginx 中 `proxy_pass` 端口一致。

**PM2 配置文件示例**（`ecosystem.config.js`，放在项目根目录）：

```javascript
module.exports = {
  apps: [
    {
      name: "youyacao-web",
      cwd: "/path/to/www.youyacao.cn",  // 改为实际路径
      script: "node_modules/.bin/next",
      args: "start",
      env: {
        NODE_ENV: "production",
        PORT: 8080,
      },
      instances: 1,
      autorestart: true,
      watch: false,
    },
  ],
};
```

启动与常用命令：

```bash
pm2 start ecosystem.config.js
pm2 status
pm2 logs youyacao-web
pm2 restart youyacao-web
pm2 stop youyacao-web
```

#### 方式 C：使用 systemd（不依赖 PM2 时）

创建 `/etc/systemd/system/youyacao-web.service`（路径与用户按需修改）：

```ini
[Unit]
Description=Youyacao Software Website
After=network.target

[Service]
Type=simple
User=www-data
WorkingDirectory=/path/to/www.youyacao.cn
ExecStart=/usr/bin/node node_modules/.bin/next start
Environment=NODE_ENV=production
Environment=PORT=8080
Restart=on-failure

[Install]
WantedBy=multi-user.target
```

**说明**：`WorkingDirectory` 必须为项目根目录；`PORT=8080` 与 Nginx 反代一致。然后执行：

```bash
sudo systemctl daemon-reload
sudo systemctl enable youyacao-web
sudo systemctl start youyacao-web
sudo systemctl status youyacao-web
```

### 步骤五：Nginx 反向代理（必做，否则访问到的是根目录 index.html）

本应用由 Next 进程提供页面，**必须**用 Nginx 将域名请求转发到 Node 端口，否则 Nginx 会按静态站处理，直接返回网站根目录下的 index.html，而不是 Next 渲染的首页。

若希望通过 80/443 用域名访问，在对应站点的 Nginx 配置中添加反向代理（端口与步骤四中 Node 监听一致，如 8080）：

```nginx
server {
    listen 80;
    server_name www.youyacao.cn youyacao.cn;

    location / {
        proxy_pass http://127.0.0.1:8080;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

**说明**：`proxy_pass http://127.0.0.1:8080` 表示把当前站点的请求转发到本机 8080 端口，由 Next 进程处理并返回页面。配置后执行 `sudo nginx -t && sudo nginx -s reload` 重载 Nginx。若需 HTTPS，可使用 Let's Encrypt 等申请证书并配置 `listen 443 ssl`。

### 服务端注意事项

- **写权限**：后台保存底部内容会写入 `src/data/footer.json`，运行用户对该文件及所在目录需有写权限。  
- **端口**：应用默认监听 `PORT` 环境变量（`npm start` 为 8080）；若用 Nginx 反代，确保 Nginx 中 `proxy_pass` 端口与上述一致。  
- **防火墙**：若仅通过 Nginx 对外，可只开放 80/443，无需对公网开放 Node 端口。  
- **更新部署**：拉取新代码后执行 `npm ci`、`npm run build`，再重启进程（如 `pm2 restart youyacao-web` 或 `systemctl restart youyacao-web`）。

---

## 宝塔面板部署

若服务器已安装 **宝塔面板**（BT Panel / aaPanel），可按以下步骤部署本程序。

### 一、安装 Node.js

1. 登录宝塔面板 → **软件商店** → 搜索 **Node 版本管理器**，安装。
2. 打开 Node 版本管理器 → 安装 **v18** 或 **v20**（LTS），设为默认版本。
3. 在面板 **终端** 中执行 `node -v` 和 `npm -v`，确认安装成功。

### 二、创建站点与目录

1. **网站** → **添加站点**，填写域名（如 `www.youyacao.cn`），PHP 版本选「纯静态」即可，根目录可为 `/www/wwwroot/www.youyacao.cn`。
2. 若通过 SSH 或面板终端操作，进入站点目录：

```bash
cd /www/wwwroot/www.youyacao.cn
```

### 三、克隆代码并构建

```bash
# 若目录已有其他文件，可先清空或使用子目录
cd /www/wwwroot/www.youyacao.cn
git clone https://gitee.com/youyacao/www.youyacao.cn.git .
# 或：git clone https://github.com/youyacao/www.youyacao.cn.git .

# 安装依赖
npm install

# 生产构建
npm run build
```

### 四、配置环境变量

在项目根目录创建 `.env.local`，生产环境务必修改后台密码：

```bash
ADMIN_USERNAME=admin
ADMIN_PASSWORD=你的强密码
```

### 五、使用 PM2 管理进程

1. 宝塔 **软件商店** → 搜索 **PM2 管理器**，安装。
2. 打开 PM2 管理器 → **添加项目**（注意：启动文件必须填项目内真实存在的可执行文件路径，不能填 `npm`）：
   - **启动文件**：`node_modules/.bin/next`（或完整路径 `/www/wwwroot/www.youyacao.cn/node_modules/.bin/next`）
   - **运行目录**：`/www/wwwroot/www.youyacao.cn`
   - **项目名称**：`youyacao-web`
   - **运行参数**：`start`
   - **环境变量**：`NODE_ENV=production`、`PORT=8080`（或自定义端口）

若出现提示「【node v22.22.0】中未安装【pnpm】,已为您切换到npm创建」：表示当前 Node 环境下未安装 pnpm，PM2 管理器已自动改用 npm 创建项目。**可直接确认**，不影响部署；本项目使用 npm 即可。npm 与 pnpm 的区别见下方说明。

或通过 SSH/终端添加（无需在面板填启动文件）：

```bash
cd /www/wwwroot/www.youyacao.cn
NODE_ENV=production PORT=8080 pm2 start node_modules/.bin/next --name youyacao-web -- start
pm2 save
pm2 startup
```

**npm 与 pnpm 简要区别**：npm 是 Node.js 自带的包管理器，随 Node 安装；pnpm 是第三方包管理器，需单独安装（如 `npm install -g pnpm`）。两者都能安装依赖、运行脚本，本项目用 npm 或 pnpm 均可。宝塔 PM2 在未检测到 pnpm 时会自动用 npm，行为一致。

### 六、配置 Nginx 反向代理（必做）

若不配置反向代理，访问域名时 Nginx 会按**静态站点**处理：在网站根目录（如 `/www/wwwroot/www.youyacao.cn`）下查找文件并返回，因此你会看到该目录下的 **index.html**，而不是 Next 渲染的首页。本应用由 **Next 进程（监听 8080）** 提供页面，必须把请求转发到 8080。

1. 宝塔 **网站** → 找到对应站点 → **设置** → **反向代理**。
2. 添加反向代理：
   - **代理名称**：`node`（自定义）
   - **目标 URL**：`http://127.0.0.1:8080`（与 PM2 中 `PORT` 一致）
   - 提交后保存。

或手动编辑 Nginx 配置（站点设置 → 配置文件）：

```nginx
location / {
    proxy_pass http://127.0.0.1:8080;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection 'upgrade';
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
    proxy_cache_bypass $http_upgrade;
}
```

保存后重载 Nginx。配置完成后，访问域名时请求会转发到 Next，返回的才是本项目页面；运行目录应填**项目根目录**，不能填 `.next`。

### 七、配置 SSL（可选）

在宝塔 **网站** → 站点 **SSL** 中申请 Let's Encrypt 证书，开启强制 HTTPS 即可。

### 八、宝塔部署注意事项

- **端口**：本程序 `npm start` 默认使用 **8080**，PM2 与 Nginx 中 `proxy_pass` 需与此一致。
- **目录权限**：确保 `src/data/footer.json` 及所在目录对运行用户有写权限（宝塔默认 `www` 用户）。
- **更新**：拉取新代码后执行 `npm install`、`npm run build`，再在 PM2 管理器中 **重启** `youyacao-web`。

**关于「未安装 pnpm，已切换到 npm」**：宝塔 PM2 会优先检测 pnpm；若当前 Node 版本下未安装 pnpm，会提示并改用 npm 创建项目。npm 随 Node 自带，pnpm 需单独安装；两者对本项目的安装与运行效果相同，选其一即可，无需再装 pnpm。

### 九、PM2 进程反复重启（崩溃）的排查

若 PM2 里进程状态为 **online** 但 **↺ 重启次数** 一直增加（如 107、200…），说明进程在反复崩溃后被 PM2 自动拉起，属于**启动失败、循环重启**，并非真正运行成功。

**第一步：看崩溃原因**

在服务器 SSH 或宝塔终端执行（进程名若为 `next` 或 `youyacao-web` 请替换）：

```bash
pm2 logs next --lines 50
# 或
pm2 logs youyacao-web --lines 50
```

重点看 **Error**、**EADDRINUSE**、**Cannot find module**、**no such file** 等报错。

**第二步：按常见原因逐项检查**

| 可能原因 | 处理办法 |
|----------|----------|
| **未构建** | 在项目目录执行 `npm run build`，确认存在 `.next` 目录后再用 PM2 启动。 |
| **端口被占用** | 换端口：环境变量设 `PORT=8081`（或其它未占用端口），Nginx 反向代理也改为同一端口。 |
| **运行目录错误** | PM2「运行目录」必须为项目根目录（如 `/www/wwwroot/www.youyacao.cn`），且该目录下要有 `node_modules` 和 `.next`。 |
| **启动文件路径** | 启动文件填 `node_modules/.bin/next`，或填绝对路径如 `/www/wwwroot/www.youyacao.cn/node_modules/.bin/next`。 |

**第三步：先手动跑一次确认**

在项目目录执行：

```bash
cd /www/wwwroot/www.youyacao.cn
NODE_ENV=production PORT=8080 node node_modules/.bin/next start
```

若终端里报错（如端口占用、找不到 .next），按报错修好后再用 PM2 启动；若手动运行正常，再在 PM2 中检查运行目录、启动文件、环境变量是否与上面一致。

---

## 目录结构

```
├── src/
│   ├── data/             # 静态数据
│   │   ├── footer.json   # 底部内容（可由后台管理）
│   │   ├── products.json # 产品列表
│   │   └── categories.json # 分类结构
│   ├── app/              # 页面与路由
│   │   ├── page.tsx      # 首页
│   │   ├── products/     # 产品大全
│   │   ├── about/        # 关于我们
│   │   ├── admin/        # 后台管理
│   │   └── api/          # API 接口
│   ├── components/       # 组件
│   └── lib/              # 工具函数
```

## 后台管理

访问 `/admin` 可管理网站底部文字内容，包括：
- 关于我们链接
- 旗下软件链接
- 联系方式
- 版权与备案信息
- 法律链接

### 默认管理员账号

| 项目 | 默认值 |
|------|--------|
| **账号** | `admin` |
| **密码** | `youyacao2025` |

生产环境建议通过环境变量覆盖，避免使用默认密码：

- `ADMIN_USERNAME`：管理员账号（不设置则使用 `admin`）
- `ADMIN_PASSWORD`：管理员密码（不设置则使用 `youyacao2025`）

示例（`.env.local`）：

```bash
ADMIN_USERNAME=admin
ADMIN_PASSWORD=你的强密码
```

> 注意：API 写入依赖 Node.js 文件系统，部署至 Vercel 等 serverless 平台时需接入数据库或外部存储。

---

## 服务端搭建流程（程序员简要版）

面向有经验的开发者，仅列必要步骤与命令，细节见上文「服务端部署与运行」与「宝塔面板部署」。

| 步骤 | 操作 |
|------|------|
| 1 | 服务器安装 Node.js 18+，进入站点目录（如 `/www/wwwroot/www.youyacao.cn`） |
| 2 | `git clone <仓库地址> .` → `npm install` → `npm run build` |
| 3 | 项目根目录新建 `.env.local`，配置 `ADMIN_USERNAME`、`ADMIN_PASSWORD`（生产务必改默认密码） |
| 4 | 启动：`NODE_ENV=production PORT=8080 node node_modules/.bin/next start`，或用 PM2：`pm2 start node_modules/.bin/next --name youyacao-web -- start`，环境变量 `NODE_ENV=production`、`PORT=8080` |
| 5 | Nginx 为该站点配置反向代理，`location /` → `proxy_pass http://127.0.0.1:8080`，重载 Nginx |
| 6 | 防火墙放行 80/443；若仅通过 Nginx 访问，可不放行 8080 |

**要点**：运行目录为项目根目录（含 `package.json`、`.next`），启动文件为 `node_modules/.bin/next` 且参数为 `start`；未配置反代时访问域名会落到根目录静态文件（如 index.html），需配反代才能访问 Next 应用。

---

## 参与贡献

1. Fork 本仓库
2. 新建 Feat_xxx 分支
3. 提交代码
4. 新建 Pull Request
