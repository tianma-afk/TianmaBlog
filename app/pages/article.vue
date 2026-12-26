<script setup lang="ts">
import { posts } from '~/data/library'
import { siteConfig } from '~/data/site'

const { resumeHref } = useSiteLinks()

useSeoMeta({
  title: `文章 · ${siteConfig.title}`,
  description: '来自天马的书房的文章与记录。',
})
</script>

<template>
  <SiteShell active="/article" header-text="最近更新">
    <ZTitle as="h1" icon="👀">
      来自<mark>{{ siteConfig.title }}</mark>的文章
    </ZTitle>

    <div class="article-list">
      <ZArticle
        v-for="article in posts"
        :key="article.slug"
        :slug="article.slug"
        :date="article.date"
        :title="article.title"
        :summary="article.summary"
      />
    </div>

    <div class="article-more">
      <ZRawLink to="/project">
        <ZIcon name="ri:code-line" />
        <span>项目</span>
      </ZRawLink>
      <ZRawLink to="/log">
        <ZIcon name="ri:history-line" />
        <span>日志</span>
      </ZRawLink>
      <ZRawLink :to="resumeHref">
        <ZIcon name="ri:file-user-line" />
        <span>简历</span>
      </ZRawLink>
    </div>
  </SiteShell>
</template>

<style scoped>
.article-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(320px, 100%), 1fr));
  gap: 8px;
}

.article-more {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 8px;
  margin: 16px 0;
  font-size: min(2rem, 6vw);
  font-weight: bold;
}

.article-more a {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  opacity: 0.2;
  padding: 0.3em 0.5em;
  border-radius: 8px;
  transition: opacity 0.2s, background-color 0.2s, color 0.2s;
}

.article-more a:hover {
  opacity: 1;
  background-color: var(--c-primary-soft);
  color: var(--c-primary);
}
</style>
