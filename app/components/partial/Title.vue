<script setup lang="ts">
defineProps<{
  icon?: string
  center?: boolean
  as?: 'h1' | 'h2'
}>()
</script>

<template>
  <component :is="as || 'h2'" class="z-title" :class="{ 'z-title-center': center }">
    <ZIcon v-if="icon?.includes(':')" :name="icon" />
    <span v-else-if="icon" aria-hidden="true">{{ icon }}</span>
    <span v-else-if="!center" class="title-mark" aria-hidden="true" />
    <span class="title-text">
      <slot />
    </span>
  </component>
</template>

<style scoped>
.z-title {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem 0.6rem;
  margin: 1.5rem 0.5rem 1.25rem;
  font-size: clamp(1.5rem, 3.5vw, 2rem);
  font-weight: 700;
  color: var(--c-text);
}

.z-title-center {
  justify-content: center;
  margin: 2rem;
  text-align: center;
}

.title-mark {
  display: inline-block;
  width: 6px;
  height: 0.95em;
  margin-right: 2px;
  border-radius: 6px;
  background-color: var(--c-primary);
}
</style>
