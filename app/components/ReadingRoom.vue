<script setup lang="ts">
import { resume } from '~/data/resume'
</script>

<template>
  <BlogShell>
    <section class="intro">
      <div>
        <h1>你好，我是<span>天马</span>。</h1>
        <p>在华南理工大学读软件工程，做大模型应用开发。</p>
        <a :href="`https://github.com/${resume.github}`">GitHub ↗</a>
      </div>
      <Bookshelf />
    </section>
    <PostList />
  </BlogShell>
</template>
