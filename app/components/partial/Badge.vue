<script setup lang="ts">
const props = defineProps<{
  img?: string
  text?: string
  link?: string
  round?: boolean
  square?: boolean
  monochrome?: boolean
}>()

const isRound = computed(() => (props.img ? !props.square : props.round))
</script>

<template>
  <ZRawLink class="z-badge" :class="{ round: isRound }" :to="link">
    <img
      v-if="img"
      class="badge-icon"
      :src="img"
      alt=""
      width="16"
      height="16"
      :data-monochrome="monochrome ? '' : undefined"
    >
    <span class="badge-text">
      <slot>{{ text }}</slot>
    </span>
  </ZRawLink>
</template>

<style scoped>
.z-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.3em;
  margin: 0.15em;
  padding: 0.2em 0.55em;
  border: 1px solid var(--c-border);
  border-radius: 6px;
  background-color: var(--c-bg-2);
  font-size: 0.85em;
  line-height: 1.3;
  color: var(--c-text-1);
  transition: color 0.2s, background-color 0.2s;
}

.z-badge[href]:hover {
  background-color: var(--c-bg-3);
  color: var(--c-text);
}

.z-badge.round {
  border-radius: 999px;
}

.badge-icon {
  display: block;
  width: 1em;
  height: 1em;
  object-fit: contain;
  flex-shrink: 0;
}

.badge-text:empty {
  display: none;
}
</style>
