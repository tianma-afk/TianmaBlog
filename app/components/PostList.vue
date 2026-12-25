<script setup lang="ts">
import { posts, sections, type Section } from '~/data/library'
const props = defineProps<{ section?: Section }>()
const query = ref('')
const entries = computed(() => posts.filter(post => !props.section || props.section === post.section))
const results = computed(() => {
  const term = query.value.trim().toLowerCase()
  return entries.value.filter(post => [post.title, post.summary, sections[post.section].title, ...post.paragraphs]
    .some(text => text.toLowerCase().includes(term)))
})
</script>

<template>
  <section class="paper">
    <div class="list-heading">
      <h1 v-if="section">{{ sections[section].title }}</h1>
      <h2 v-else>最近更新</h2>
      <ClientOnly>
        <label v-if="entries.length" class="search">
          <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="8" cy="8" r="6" /><path d="m13 13 5 5" /></svg>
          <input v-model="query" type="search" placeholder="搜索文章" aria-label="搜索文章">
        </label>
      </ClientOnly>
    </div>
    <NuxtLink v-for="post in results" :key="post.slug" class="entry" :to="`/posts/${post.slug}`">
      <time :datetime="post.date">{{ post.date.replace('-', '.') }}</time>
      <div>
        <h3>{{ post.title }}</h3>
        <p>{{ post.summary }}</p>
      </div>
      <span v-if="!section" class="category">{{ sections[post.section].title }}</span>
    </NuxtLink>
    <p v-if="!results.length" role="status" class="empty">
      {{ entries.length ? '没有找到相关文章。' : '还没有发布作品。' }}
      <button v-if="entries.length" @click="query = ''">清除搜索</button>
      <NuxtLink v-else to="/"><ChevronLeft />返回首页</NuxtLink>
    </p>
  </section>
</template>
