# 天马的书房

用 Nuxt 搭建的个人主页与博客，界面布局与视觉风格参考 [L33Z22L11/homepage-v5](https://github.com/L33Z22L11/homepage-v5)，简历排版参考 [L33Z22L11/zhilu-cv](https://github.com/L33Z22L11/zhilu-cv)，收录个人简介、技术笔记、项目实践、时间线足迹与简历。

## 本地启动

需要 **Node.js 24.15.0+（24.x），或 26+**，以及 npm。项目根目录的 `.node-version` 记录了本次验证使用的版本；它不会自动升级你的系统 Node。

```bash
npm install
npm run dev
```

打开终端显示的本地地址，默认是 http://localhost:3000。

如果当前电脑还在使用 Node 24.11.0，暂时不升级也可以先这样启动，命令只使用 npm 缓存中的临时 Node：

```bash
npx --yes --package=node@24.15.0 -- node node_modules/nuxt/bin/nuxt.mjs dev
```

此临时命令要求先安装好依赖；日常开发建议直接将系统 Node 升级到兼容版本。

## 当前功能

- **主页（`/`）**：参考 `homepage-v5` 的左侧固定侧边栏 + 顶部毛玻璃栏 + `ZField` 分栏排版，展示个人简介、快捷入口、近期活动与关于主页，并内置浅色 / 跟随系统 / 深色三档主题切换与移动端抽屉菜单。
- **文章（`/article` 及 `/posts/[slug]`）**：采用 `homepage-v5` 的极简文章卡片网格与正文页，禁用 JavaScript 时仍能浏览和阅读。
- **项目（`/project`）**：采用 `homepage-v5` 风格的 GitHub 开源项目卡片，展示 `OpenMHS`、`touchDB`、`EchoCampus`、`TianmaBlog`、`SCUTWiki`、`bigbro-design-skill` 及仓库动态数据。
- **日志（`/log`）**：采用 `homepage-v5` 垂直时间线记录关键里程碑节点。
- **简历（`/resume` 及 `cv.*` 子域名）**：独立保持 `zhilu-cv` 排版、暗色模式、A4 打印 / 本地私密 PDF 导出与隐私脱敏策略。

## 修改入口

| 需要修改 | 文件 |
| --- | --- |
| 站点信息、开源项目与日志时间线 | `app/data/site.ts` |
| 文章列表（按时间倒序添加，slug 唯一） | `app/data/library.ts` |
| 侧边栏、顶栏与公共外壳 | `app/components/SiteShell.vue`、`app/components/ZSidebar.vue`、`app/components/ZHeader.vue` |
| 首页与基础 UI 组件 | `app/components/HomePage.vue`、`app/components/partial/*` |
| 文章、项目、日志与正文页 | `app/pages/article.vue`、`app/pages/project.vue`、`app/pages/log.vue`、`app/pages/posts/[slug].vue` |
| cv 子域名与首页分流 | `app/pages/index.vue`、`app/composables/useSiteLinks.ts` |
| 简历内容与排版 | `app/data/resume.ts`、`app/assets/css/resume.css` |
| 主题色与全局样式 | `app/assets/css/color.css`、`app/assets/css/main.css`、`app/composables/useThemeMode.ts` |
| 站点标题、描述与 Nuxt 配置 | `nuxt.config.ts` |

## 验证

```bash
npm run typecheck
npm run build
npx playwright install chromium
npm run test:e2e
npm run test:resume-export
```

浏览器测试会自动在独立的 4173 端口启动构建后的 Node 服务（不复用已有进程），覆盖桌面/手机、侧边栏抽屉、主题切换、文章搜索与阅读、栏目导航、项目与时间线页、简历打印、跨域返回、窄屏、404 以及无 JavaScript 访问。截图与失败追踪位于被 Git 忽略的 `test-results/`。

如果 Chromium 下载受限，而电脑已安装 Chrome，可以用本机浏览器验证：

```bash
# Git Bash / macOS / Linux
PLAYWRIGHT_CHANNEL=chrome npm run test:e2e

# PowerShell
$env:PLAYWRIGHT_CHANNEL='chrome'; npm run test:e2e
```

生产预览：

```bash
npm run build
npm run preview
```

## 后续部署到 Vercel

本阶段只在本地构建和验证，尚未发布。之后将仓库导入 Vercel，使用 Nuxt 框架预设、`npm run build` 构建命令，并保留平台默认输出目录设置即可；当前不需要手写 `vercel.json`。选择兼容的 Node 版本。

Vercel 会根据平台环境选择 Nitro 部署目标，本地默认仍是 Node server。自定义域名应在 Vercel 项目中配置，不依赖 GitHub Pages 的 `CNAME` 文件。

参考：[Nuxt 部署平台](https://nuxt.com/deploy) · [Vercel Nuxt 文档](https://vercel.com/docs/frameworks/full-stack/nuxt)

简历页面、修改入口及 cv 子域名配置详见 [简历说明](docs/resume.md)。

公开简历姓名为「**博」（仅露出名字末字）、电话脱敏、邮箱完整公开；完整投递版仅在本机生成：`npm run resume:pdf`。完整信息与 PDF 均位于 Git 忽略的 `.private/resume/`，不要放入 `public/` 或上传部署。配置与安全边界见简历说明。

## 致谢与许可

- 主页设计与布局参考 [L33Z22L11/homepage-v5](https://github.com/L33Z22L11/homepage-v5)（MIT，见 `docs/licenses/homepage-v5-MIT.txt`）
- 简历排版参考 [L33Z22L11/zhilu-cv](https://github.com/L33Z22L11/zhilu-cv)（MIT，见 `docs/licenses/zhilu-cv-MIT.txt`）
