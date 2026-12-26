<script setup lang="ts">
import type { NuxtError } from '#app'

defineProps<{ error: NuxtError }>()
</script>

<template>
  <SiteShell header-text="出错了">
    <div class="wrapper error-wrapper">
      <ZTitle as="h1">
        {{ error.statusCode === 404 ? '没有找到这个页面' : '页面暂时无法打开' }}
      </ZTitle>
      <ZField :label="String(error.statusCode || 500)">
        <p class="error-message">
          {{ error.statusMessage || error.message || '请求的页面不存在或已被移动。' }}
        </p>
        <div class="error-actions">
          <a href="/" class="error-home-link">
            <ZIcon name="ri:arrow-left-line" />
            <span>返回首页</span>
          </a>
        </div>
      </ZField>
    </div>
  </SiteShell>
</template>

<style scoped>
.error-wrapper {
  padding-top: 2rem;
}

.error-message {
  color: var(--c-text-2);
}

.error-actions {
  margin-top: 1.25rem;
}

.error-home-link {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.45em 0.85em;
  border: 1px solid var(--c-bg-soft);
  border-radius: 0.5em;
  background-color: var(--c-primary);
  color: var(--c-bg);
  font-weight: 500;
}

.error-home-link:hover {
  filter: contrast(0.92);
}
</style>
