<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="public/logo-dark.png" />
    <img src="public/logo.png" width="140" alt="天马的书房" />
  </picture>
  <h1>天马的书房</h1>
  <p>个人主页、开源项目展台、随笔阅读与隐私友好在线简历，一套轻量 Nuxt 应用统一承载。</p>
  <p>
    <img src="https://img.shields.io/badge/Nuxt-4.6.4-1a66ff?style=flat-square&logo=nuxt&logoColor=white" alt="Nuxt 4.6.4" />
    <img src="https://img.shields.io/badge/Vue-3.5-1a66ff?style=flat-square&logo=vuedotjs&logoColor=white" alt="Vue 3.5" />
    <img src="https://img.shields.io/badge/TypeScript-5.9-2d231c?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript 5.9" />
    <img src="https://img.shields.io/badge/E2E%20Tests-50%20Passed-f9a326?style=flat-square&logo=playwright&logoColor=2d231c" alt="50 E2E Tests Passed" />
    <img src="https://img.shields.io/badge/Node-24.15%2B-2d231c?style=flat-square&logo=nodedotjs&logoColor=white" alt="Node 24.15+" />
  </p>
</div>

## 为什么做

平时和同学交流技术、在社区分享作品或准备实习投递时，个人简介、技术随笔、GitHub 开源项目和个人简历常常分散在不同网站里，每更新一段经历都要四处同步。直接把简历挂到公网上时，真实姓名和手机号容易被随手抓取；等真正投递岗位时，又希望立刻拿到排版精致、联系方式完整的一页 A4 文档。

**天马的书房**把个人主页、文章、开源项目、日志时间线和在线简历收拢进同一个轻快站点。日常对外当作个人名片与写作空间，需要投递简历时，在本地执行一条命令即可输出完整信息的 PDF。

## 做了什么

| 模块 | 核心体验 | 你能得到什么 |
| --- | --- | --- |
| 个人主页 | 左侧固定侧边栏搭配宽敞分栏，内置浅色、深色与跟随系统三档主题切换 | 打开首页就能看清个人简介、近期动态与社交入口，窄屏自动收纳为抽屉菜单 |
| 文章阅读 | 极简网格卡片集中展示近期随笔，每篇文章配有独立正文页与快速返回 | 专注阅读体验，离线或关闭浏览器脚本时照常打开正文 |
| 开源项目 | 卡片式收录 6 个核心 GitHub 仓库，自动同步星标、派生数、更新日期与作者头像水印 | 一站式浏览 OpenMHS、touchDB、EchoCampus、SCUTWiki 等公开作品，点击直达源码 |
| 日志时间线 | 竖向时间轴按关键节点记录建站历程与开源进展 | 几秒内回顾阶段里程碑与代表项目 |
| 在线简历与本机导出 | 公开网页展示脱敏信息并支持 `cv.` 子域名直达，顶部保留返回与打印双图标 | 安心分享公开简历链接，求职投递时在本机一键合成包含完整联系方式的单页 A4 简历 |

## 怎么做的

- **统一视觉与本地托管资源**：主页参考开源项目 `homepage-v5` 的侧边栏与分栏节奏，自研品牌 Logo 提供浅色与深色双版本自动适配；正文字体 `InterVariable` 与技术栈图标均随项目本地托管，页面加载迅速且观感一致。
- **主站主题与简历打印双轨隔离**：主站支持随时切换明暗外观并持久记住偏好，简历页则拥有独立的白纸黑字与 A4 打印样式，日常切换深色模式时简历纸张与打印比例依旧保持精准。
- **公开浏览与私密投递分离**：网页源码只保存脱敏后的展示信息，真实姓名与电话存放在受 Git 忽略的 `.private` 本地目录。执行导出命令时，脚本先扫描公开源码与构建产物确认边界清晰，再启动仅限本机访问的临时渲染环境写入完整联系方式并生成 PDF，整个过程留在本机完成。
- **单应用双域名分流**：部署到同一个 Nuxt 服务端渲染实例后，访问主域名进入个人主页，访问 `cv.` 子域名则由服务端直接输出简历页，日常只需维护一份代码。

## 做的效果如何

- **50 项跨端自动化验证全绿**：Playwright 覆盖桌面端与 iPhone 13 移动端，对主页、文章、6 个开源项目卡片、日志时间线、主题切换、320px 窄屏抽屉、404 页面、关闭脚本访问与简历打印逐项回归。
- **7 项私密导出与防泄露测试全绿**：自动校验身份配置、拦截外部网络请求、扫描源码与构建产物，并在导出结束后自动关闭临时服务与浏览器进程。
- **单页 A4 精准落版**：简历在桌面、320px 手机端与 A4 打印中保持一致的字号与行高，完整投递版紧凑落在单页纸内，底部保留约 13.7 mm 留白。
- **服务端首屏直出**：全站采用 Nuxt 服务端渲染，关闭 JavaScript 时依然能够完整阅读文章正文与公开简历。

## 快速体验

### 环境准备

需要 Node.js 24.15.0 及以上版本与 npm，仓库根目录的 [.node-version](.node-version) 记录了验证版本。

```bash
npm install
npm run dev
```

启动后在浏览器打开 `http://localhost:3000`。若本机默认 Node 版本偏低，可以借助临时版本启动开发服务：

```bash
npx --yes --package=node@24.15.0 -- node node_modules/nuxt/bin/nuxt.mjs dev
```

### 常用命令

```bash
# 类型检查与生产构建
npm run typecheck
npm run build
npm run preview

# 桌面端与移动端端到端测试，Windows 可指定本机 Chrome
npm run test:e2e

# 校验公开构建隐私边界与本机简历导出逻辑
npm run test:resume-export

# 在本机生成完整投递版 A4 PDF，输出至受忽略的 .private 目录
npm run resume:pdf
```

在 PowerShell 中指定本机 Chrome 运行测试：

```powershell
$env:PLAYWRIGHT_CHANNEL='chrome'; npm run test:e2e
```

### 常用修改入口

| 修改需求 | 对应文件 |
| --- | --- |
| 站点名称、开源项目与日志时间线 | [app/data/site.ts](app/data/site.ts) |
| 文章内容与发布时间 | [app/data/library.ts](app/data/library.ts) |
| 侧边栏导航、顶栏与首页结构 | [app/components/ZSidebar.vue](app/components/ZSidebar.vue)、[app/components/HomePage.vue](app/components/HomePage.vue) |
| 文章、项目与日志页面 | [app/pages/article.vue](app/pages/article.vue)、[app/pages/project.vue](app/pages/project.vue)、[app/pages/log.vue](app/pages/log.vue) |
| 简历内容与排版样式 | [app/data/resume.ts](app/data/resume.ts)、[app/assets/css/resume.css](app/assets/css/resume.css) |
| 主题配色、全局样式与站点配置 | [app/assets/css/color.css](app/assets/css/color.css)、[app/assets/css/main.css](app/assets/css/main.css)、[nuxt.config.ts](nuxt.config.ts) |
| 公开域名环境变量示例 | [.env.example](.env.example) |

简历配置、`cv.` 子域名绑定与本机完整 PDF 生成细则见 [docs/resume.md](docs/resume.md)。部署到 Vercel 时直接导入仓库、沿用 Nuxt 框架预设与 `npm run build` 即可。

## 作者与致谢

<table>
  <tr>
    <td align="center" width="160">
      <a href="https://github.com/tianma-afk">
        <img src="https://avatars.githubusercontent.com/u/183824852?v=4" width="68" alt="tianma-afk" />
        <br />
        <strong>天马</strong>
      </a>
      <br />
      <a href="https://github.com/tianma-afk">@tianma-afk</a>
      <br />
      <sub>站点设计、前端开发与持续维护</sub>
    </td>
  </tr>
</table>

- 主页布局与视觉设计参考 [L33Z22L11/homepage-v5](https://github.com/L33Z22L11/homepage-v5)，MIT 许可见 [docs/licenses/homepage-v5-MIT.txt](docs/licenses/homepage-v5-MIT.txt)。
- 简历排版与打印方案参考 [L33Z22L11/zhilu-cv](https://github.com/L33Z22L11/zhilu-cv)，MIT 许可见 [docs/licenses/zhilu-cv-MIT.txt](docs/licenses/zhilu-cv-MIT.txt)。
- 正文字体采用自托管的 InterVariable，许可见 [docs/licenses/inter-OFL.txt](docs/licenses/inter-OFL.txt)。
