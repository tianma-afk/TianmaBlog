import { resume } from './resume'

export interface OpenSourceProject {
  title: string
  github: string
  description: string
  fallback?: {
    stars: number
    forks: number
    updatedAt: string
  }
}

export interface TimelineEntry {
  date: string
  text: string
  code?: string
}

export const siteConfig = {
  title: '天马的书房',
  author: {
    name: '天马',
    handle: resume.github,
    avatar: `https://avatars-githubusercontent-webp.webp.se/${resume.github}`,
    email: resume.email,
    github: `https://github.com/${resume.github}`,
    school: resume.school,
    degree: resume.degree,
    role: resume.role,
  },
  subtitle: '华南理工大学软件工程 · 大模型应用开发',
  description: '天马的个人主页与博客，记录开源项目、技术学习与生活片段。',
  copyrightYear: 2026,
} as const

export const projects: OpenSourceProject[] = [
  {
    title: 'OpenMHS',
    github: 'tianma-afk/OpenMHS',
    description: '一个基于MCP的硬件控制平台，便于智能体读取和操作各类硬件设备。',
    fallback: {
      stars: 1,
      forks: 0,
      updatedAt: '2026-11-02T01:58:04Z',
    },
  },
  {
    title: 'touchDB',
    github: 'tianma-afk/touchDB',
    description: 'touchDB——初次接触一个关系数据库的实现',
    fallback: {
      stars: 0,
      forks: 0,
      updatedAt: '2026-12-14T03:38:02Z',
    },
  },
  {
    title: 'EchoCampus',
    github: 'tianma-afk/EchoCampus',
    description: '映像校园：一个校园地标智能检索与导览系统（以图搜图工具）',
    fallback: {
      stars: 0,
      forks: 0,
      updatedAt: '2026-07-04T03:54:13Z',
    },
  },
  {
    title: 'TianmaBlog',
    github: 'tianma-afk/TianmaBlog',
    description: '个人主页与博客，使用 Nuxt.js 构建',
    fallback: {
      stars: 0,
      forks: 0,
      updatedAt: '2026-11-11T04:50:28Z',
    },
  },
  {
    title: 'SCUTWiki',
    github: 'SCUTWiki/SCUTWiki',
    description: '属于华南理工大学的学生指南网站',
    fallback: {
      stars: 3,
      forks: 1,
      updatedAt: '2026-12-19T14:22:30Z',
    },
  },
  {
    title: 'bigbro-design-skill',
    github: 'SCUT-ESA/bigbro-design-skill',
    description: '一个前端设计skill',
    fallback: {
      stars: 0,
      forks: 0,
      updatedAt: '2026-12-11T13:05:35Z',
    },
  },
]

export const timeline: TimelineEntry[] = [
  {
    date: '2026-12',
    text: '个人主页：参考 homepage-v5 重构',
    code: 'Nuxt 4',
  },
  {
    date: '2026-11',
    text: '在线简历：基于 Nuxt 与 zhilu-cv 样式搭建',
  },
  {
    date: '2026-11',
    text: '开源：发布 OpenMHS，参与 SCUTWiki 学生指南建设',
  },
  {
    date: '2026-05',
    text: '项目：开发 EchoCampus 校园地标智能检索与导览系统',
  },
  {
    date: '2025-12',
    text: '实践：开始大模型应用与智能体开发实践',
  },
]
