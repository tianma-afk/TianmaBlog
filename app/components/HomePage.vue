<script setup lang="ts">
import { siteConfig } from '~/data/site'

const { resumeHref } = useSiteLinks()

useSeoMeta({
  title: siteConfig.title,
  description: siteConfig.description,
})
</script>

<template>
  <SiteShell active="/">
    <img
      class="avatar"
      :src="siteConfig.author.avatar"
      :alt="`${siteConfig.author.name} 的头像`"
      aria-hidden="true"
    >

    <div class="wrapper">
      <ZField>
        <template #label>
          <span class="hero-wave" aria-hidden="true">👋</span>
        </template>
        <h1 class="hero-title">
          你好，<br>我是<mark>{{ siteConfig.author.name }}</mark>
        </h1>
        <p class="desc">
          {{ siteConfig.subtitle }}
        </p>
        <div class="hero-actions">
          <ZButton icon="ri:quill-pen-line" to="/article" text="文章" primary />
          <ZButton icon="ri:file-user-line" :to="resumeHref" text="简历" />
          <ZButton icon="ri:github-line" :to="siteConfig.author.github" text="GitHub" />
        </div>
      </ZField>

      <ZField label="介绍">
        <p>一名华南理工大学软件工程专业本科生（28 届），专注大模型应用开发。</p>
        <p>正在维护自己的个人主页与博客，欢迎通过 GitHub 或邮件交流。</p>
      </ZField>

      <ZField label="近期活动">
        <p>
          2026 年 11 月参与开源项目
          <ZLink to="https://github.com/SCUTWiki/SCUTWiki">SCUTWiki</ZLink>
          并发布
          <ZLink to="https://github.com/tianma-afk/OpenMHS">OpenMHS</ZLink>。
        </p>
        <p>
          2026 年 12 月实现
          <ZLink to="https://github.com/tianma-afk/touchDB">touchDB</ZLink>，并参考
          <ZLink to="https://github.com/L33Z22L11/homepage-v5">homepage-v5</ZLink>
          重构了个人主页。
        </p>
      </ZField>

      <ZField label="关于主页">
        <p>
          本站使用 Nuxt 构建，个人主页样式参考
          <ZLink to="https://github.com/L33Z22L11/homepage-v5" icon="ri:github-line">L33Z22L11/homepage-v5</ZLink>，
          简历排版参考
          <ZLink to="https://github.com/L33Z22L11/zhilu-cv" icon="ri:github-line">L33Z22L11/zhilu-cv</ZLink>。
        </p>
      </ZField>
    </div>
  </SiteShell>
</template>

<style scoped>
.avatar {
  position: fixed;
  opacity: 0.2;
  right: 20vw;
  margin-right: -0.382em;
  mask-image: radial-gradient(#fff 43.7%, transparent 70.7%);
  font-size: min(100vw, 61.8vh);
  width: 1em;
  height: 1em;
  border-radius: 50%;
  object-fit: cover;
  pointer-events: none;
  z-index: -1;
}

.hero-wave {
  font-size: clamp(2.4rem, 5vw, 3rem);
  line-height: 1.1;
}

.hero-title {
  font-size: clamp(2.2rem, 5.5vw, 3rem);
  font-weight: 700;
  line-height: 1.3;
  color: var(--c-text);
}

.desc {
  margin: 1rem 0;
  font-size: clamp(1.1rem, 2.6vw, 1.5rem);
  color: var(--c-text-2);
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}
</style>
