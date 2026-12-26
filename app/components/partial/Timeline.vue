<script setup lang="ts">
import type { TimelineEntry } from '~/data/site'

defineProps<{
  entries: TimelineEntry[]
}>()
</script>

<template>
  <div class="timeline wrapper">
    <div v-for="(item, index) in entries" :key="`${item.date}-${index}`" class="timeline-item">
      <span class="timeline-item-date">
        {{ item.date }}
      </span>
      <p class="timeline-item-content">
        {{ item.text }}
        <code v-if="item.code">{{ item.code }}</code>
      </p>
    </div>
  </div>
</template>

<style scoped>
.timeline {
  position: relative;
  width: fit-content;
  max-width: 100%;
  padding-left: 1em;
}

.timeline::before {
  content: '';
  position: absolute;
  top: 0.5em;
  bottom: 0;
  left: 0;
  width: 4px;
  background-color: var(--c-bg-2);
}

.timeline-item {
  display: grid;
  justify-items: start;
  gap: 4px;
  margin: 0.5em 0;
}

.timeline-item-date {
  font-size: 0.8em;
  color: var(--c-text-2);
  font-variant-numeric: tabular-nums;
}

.timeline-item-content {
  padding: 0.5em 0.8em;
  border-radius: 0.5em;
  background-color: var(--c-bg-2);
}

.timeline-item-content code {
  margin-left: 0.3em;
}
</style>
