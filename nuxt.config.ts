export default defineNuxtConfig({
  compatibilityDate: '2026-11-04',
  devtools: { enabled: false },
  runtimeConfig: {
    public: {
      siteUrl: '',
      cvUrl: '',
    },
  },
  components: [
    { path: '~/components/partial', prefix: 'Z' },
    '~/components',
  ],
  css: [
    '~/assets/css/color.css',
    '~/assets/css/main.css',
  ],
  app: {
    head: {
      htmlAttrs: { lang: 'zh-CN' },
      title: '天马的书房',
      meta: [
        { name: 'description', content: '天马的个人主页与博客，记录大模型应用开发、项目实践、技术笔记与生活。' },
        { name: 'color-scheme', content: 'light dark' },
        { name: 'theme-color', content: '#f7faff' },
      ],
      link: [
        { rel: 'icon', type: 'image/png', href: '/favicon.png' },
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'apple-touch-icon', href: '/favicon.png' },
      ],
      script: [
        {
          innerHTML: `(function(){try{var t=localStorage.getItem('tianma-theme');if(t==='light'||t==='dark'){document.documentElement.classList.add(t)}}catch(e){}})()`,
        },
      ],
    },
  },
})
