<script setup lang="ts">
import { posts, sections } from '~/data/library'

definePageMeta({ key: route => route.path })
const slug = useRoute().params.slug
const post = posts.find(item => item.slug === slug)
if (!post) throw createError({ statusCode: 404, fatal: true })
const category = sections[post.section].title
useSeoMeta({ title: `${post.title} · 天马的书房`, description: post.summary })
</script>

<template>
  <BlogShell :active="post.section">
    <article class="paper article">
      <NuxtLink :to="`/${post.section}`"><ChevronLeft />{{ category }}</NuxtLink>
      <h1>{{ post.title }}</h1>
      <time :datetime="post.date">{{ post.date.replace('-', '.') }}</time>
      <p v-for="paragraph in post.paragraphs" :key="paragraph">{{ paragraph }}</p>
    </article>
  </BlogShell>
</template>
