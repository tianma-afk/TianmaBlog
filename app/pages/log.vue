<script setup lang="ts">
import { siteConfig, timeline } from '~/data/site'

useSeoMeta({
  title: `日志 · ${siteConfig.title}`,
  description: '互联网上的活动记录与建站历程。',
})
</script>

<template>
  <SiteShell active="/log" header-text="互联网上的活动记录">
    <h1 class="sr-only">
      互联网上的活动记录
    </h1>
    <ZTimeline :entries="timeline" />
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
</style>
