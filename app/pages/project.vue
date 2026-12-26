<script setup lang="ts">
import { projects, siteConfig } from '~/data/site'

useSeoMeta({
  title: `项目 · ${siteConfig.title}`,
  description: '参与和维护的开源项目。',
})
</script>

<template>
  <SiteShell active="/project" header-text="参与的开源项目">
    <h1 class="sr-only">
      参与的开源项目
    </h1>
    <section class="project-list" aria-label="参与的开源项目">
      <ZProject v-for="project in projects" :key="project.title" v-bind="project" />
    </section>
  </SiteShell>
</template>

<style scoped>
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
}

.project-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(20em, 100%), 1fr));
  gap: 1rem;
}
</style>
