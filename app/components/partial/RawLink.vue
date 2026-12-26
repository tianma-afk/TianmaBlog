<script setup lang="ts">
const props = defineProps<{ to?: string }>()
const external = computed(() => Boolean(props.to && /^(?:https?:|mailto:|tel:)/.test(props.to)))
</script>

<template>
  <a v-if="to === '#'" :href="to"><slot :external="false" /></a>
  <span v-else-if="to === undefined"><slot :external="false" /></span>
  <a v-else-if="external" :href="to" target="_blank" rel="noopener noreferrer">
    <slot :external="true" />
  </a>
  <NuxtLink v-else :to="to">
    <slot :external="false" />
  </NuxtLink>
</template>
