export default defineNuxtConfig({
  compatibilityDate: '2026-11-04',
  devtools: { enabled: false },
  runtimeConfig: {
    public: {
      siteUrl: '',
      cvUrl: '',
    },
  },
  css: ['~/assets/css/main.css'],
  app: {
    head: {
      htmlAttrs: { lang: 'zh-CN' },
      title: '天马的书房',
      meta: [
        { name: 'description', content: '天马的个人博客，记录大模型应用开发、项目实践与生活。' },
        { name: 'theme-color', content: '#f7faff' },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
      ],
    },
  },
})
