# 天马的书房

用 Nuxt 搭建的个人博客，收录技术笔记、小说、日志和简历。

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

- 首页按月份展示最近更新，支持搜索文章标题、栏目、摘要和正文。
- 博客、小说、日志共用栏目页，每篇文章都有独立链接。禁用 JavaScript 时仍能浏览和阅读。
- 简历排版参考 zhilu-cv，支持手机、暗色模式、A4 打印 / 保存 PDF 与 cv 子域名根路径。

## 修改入口

| 需要修改 | 文件 |
| --- | --- |
| 栏目与文章（按时间倒序添加，slug 唯一） | `app/data/library.ts` |
| 首页介绍与插画 | `app/components/ReadingRoom.vue`、`app/components/Bookshelf.vue` |
| 导航与文章列表 | `app/components/BlogShell.vue`、`app/components/PostList.vue` |
| 栏目与正文 | `app/pages/[section].vue`、`app/pages/posts/[slug].vue` |
| cv 子域名与首页分流 | `app/pages/index.vue`、`app/composables/useSiteLinks.ts` |
| 简历内容与排版 | `app/data/resume.ts`、`app/assets/css/resume.css` |
| 全局配色、字体、手机适配 | `app/assets/css/main.css` |
| 站点标题、描述与 Nuxt 配置 | `nuxt.config.ts` |

## 验证

```bash
npm run typecheck
npm run build
npx playwright install chromium
npm run test:e2e
```

浏览器测试会自动在独立的 4173 端口启动构建后的 Node 服务（不复用已有进程），覆盖桌面/手机、文章搜索与阅读、栏目导航、简历打印、跨域返回、窄屏、404 以及无 JavaScript 访问。截图与失败追踪位于被 Git 忽略的 `test-results/`。

如果 Chromium 下载受限，而电脑已安装 Chrome，可以用本机浏览器验证（本次使用此方式）：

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

设计假设与当前阶段范围见 [实现说明](docs/implementation-notes.md)。


简历页面、修改入口及 cv 子域名配置详见 [简历说明](docs/resume.md)。

公开简历姓名为「**博」（仅露出名字末字）、电话脱敏、邮箱完整公开；完整投递版仅在本机生成：`npm run resume:pdf`。完整信息与 PDF 均位于 Git 忽略的 `.private/resume/`，不要放入 `public/` 或上传部署。配置与安全边界见简历说明。
