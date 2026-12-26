<script setup lang="ts">
defineProps<{
  to: string
  text?: string
  icon?: string
}>()
</script>

<template>
  <ZRawLink class="z-link" :to="to">
    <ZIcon v-if="icon" class="domain-icon" :name="icon" />
    <slot>{{ text }}</slot>
  </ZRawLink>
</template>

<style scoped>
.z-link {
  margin: 0 -0.1em;
  padding: 0 0.12em;
  background: linear-gradient(var(--c-primary-soft), var(--c-primary-soft)) no-repeat center bottom / 100% 0.12em;
  color: var(--c-primary);
  transition: background-size 0.2s, border-radius 0.2s;
}

.z-link:hover {
  border-radius: 0.3em;
  background-size: 100% 100%;
}

.domain-icon {
  margin-right: 0.15em;
}
</style>
