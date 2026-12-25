<script setup lang="ts">
import { sections } from '~/data/library'
const { resumeHref } = useSiteLinks()
defineProps<{ active?: string }>()
</script>

<template>
  <div class="site">
    <header class="masthead">
      <NuxtLink class="brand" to="/"><img src="/favicon.svg" width="30" height="30" alt="">天马的书房</NuxtLink>
      <nav aria-label="主导航">
        <NuxtLink to="/">首页</NuxtLink>
        <NuxtLink v-for="(section, key) in sections" :key="key" :to="`/${key}`" :class="{ current: active === key }">{{ section.title }}</NuxtLink>
        <NuxtLink :to="resumeHref" :external="resumeHref !== '/resume'">简历</NuxtLink>
      </nav>
    </header>
    <main><slot /></main>
    <footer>© 天马的书房</footer>
  </div>
</template>
