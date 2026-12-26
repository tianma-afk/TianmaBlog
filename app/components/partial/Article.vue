<script setup lang="ts">
defineProps<{
  slug: string
  date: string
  title: string
  summary: string
}>()
</script>

<template>
  <NuxtLink class="article-card" :to="`/posts/${slug}`">
    <div class="article-header">
      <time class="article-date" :datetime="date">{{ date }}</time>
    </div>
    <h2 class="article-title">
      {{ title }}
    </h2>
    <p class="article-description">
      {{ summary }}
    </p>
  </NuxtLink>
</template>

<style scoped>
.article-card {
  display: block;
  padding: 8px;
  border-radius: 8px;
  transition: background-color 0.2s;
}

.article-card:hover {
  background-color: var(--c-bg-soft);
}

.article-card > * {
  margin: 8px;
}

.article-header {
  display: flex;
  gap: 0.8em;
  font-size: 0.8em;
  color: var(--c-text-2);
}

.article-date {
  font-variant-numeric: tabular-nums;
}

.article-title {
  font-size: 1.1em;
  font-weight: 550;
  color: var(--c-text);
}

.article-description {
  color: var(--c-text-2);
}
</style>
