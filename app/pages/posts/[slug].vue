<script setup lang="ts">
import { posts } from '~/data/library'
import { siteConfig } from '~/data/site'

definePageMeta({ key: route => route.path })

const slug = useRoute().params.slug
const post = posts.find(item => item.slug === slug)
if (!post) {
  throw createError({ statusCode: 404, message: '没有找到这篇文章', fatal: true })
}

useSeoMeta({
  title: `${post.title} · ${siteConfig.title}`,
  description: post.summary,
})
</script>

<template>
  <SiteShell active="/article" header-text="文章">
    <article class="wrapper post-article">
      <div class="post-nav">
        <NuxtLink to="/article" class="back-link">
          <ZIcon name="ri:arrow-left-line" />
          <span>返回文章</span>
        </NuxtLink>
      </div>

      <header class="post-header">
        <h1>{{ post.title }}</h1>
        <time class="post-date" :datetime="post.date">{{ post.date }}</time>
        <p class="post-summary">
          {{ post.summary }}
        </p>
      </header>

      <div class="post-body">
        <p v-for="paragraph in post.paragraphs" :key="paragraph">
          {{ paragraph }}
        </p>
      </div>
    </article>
  </SiteShell>
</template>

<style scoped>
.post-article {
  padding-top: 0.75rem;
}

.post-nav {
  margin-bottom: 1.5rem;
}

.back-link {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.3rem 0.65rem;
  border-radius: 0.45rem;
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--c-primary);
  background-color: var(--c-primary-soft);
  transition: filter 0.2s;
}

.back-link:hover {
  filter: contrast(0.92);
}

.post-header {
  padding-bottom: 1.5rem;
  border-bottom: 1px solid var(--c-border);
}

.post-header h1 {
  font-size: clamp(1.65rem, 4.2vw, 2.25rem);
  font-weight: 700;
  line-height: 1.35;
  color: var(--c-text);
}

.post-date {
  display: inline-block;
  margin-top: 0.75rem;
  font-size: 0.88rem;
  color: var(--c-text-2);
  font-variant-numeric: tabular-nums;
}

.post-summary {
  margin-top: 0.85rem;
  color: var(--c-text-2);
  font-size: 0.98rem;
}

.post-body {
  padding: 1.75rem 0;
}

.post-body p {
  font-size: 1.02rem;
  line-height: 1.95;
  color: var(--c-text-1);
  overflow-wrap: anywhere;
}

.post-body p + p {
  margin-top: 1.35em;
}
</style>
