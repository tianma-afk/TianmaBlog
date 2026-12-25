<script setup lang="ts">
import type { NuxtError } from '#app'
defineProps<{ error: NuxtError }>()
</script>

<template>
  <main class="site error-page">
    <p>{{ error.statusCode }}</p>
    <h1>{{ error.statusCode === 404 ? '没有找到这个页面' : '页面暂时无法打开' }}</h1>
    <a href="/"><ChevronLeft />返回首页</a>
  </main>
</template>
