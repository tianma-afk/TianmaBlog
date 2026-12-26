<script setup lang="ts">
import ZRawLink from './RawLink.vue'

export interface ButtonProps {
  icon?: string
  text?: string
  to?: string
  desc?: string
  primary?: boolean
}

defineProps<ButtonProps>()
</script>

<template>
  <component :is="to ? ZRawLink : 'button'" :to="to" :type="to ? undefined : 'button'" class="z-button" :class="{ primary }">
    <div class="button-main">
      <ZIcon v-if="icon" :name="icon" />
      <slot>{{ text }}</slot>
    </div>
    <div v-if="desc" class="button-desc">
      {{ desc }}
    </div>
  </component>
</template>

<style scoped>
.z-button {
  display: inline-block;
  padding: 0.45em 0.75em;
  border: 1px solid var(--c-bg-soft);
  border-radius: 0.5em;
  box-shadow: 0 2px 0.5em var(--ld-shadow);
  background-color: var(--c-bg-1);
  line-height: 1.2;
  vertical-align: middle;
  transition: filter 0.2s, background-color 0.2s;
  cursor: pointer;
}

.z-button.primary {
  background-color: var(--c-primary);
  color: var(--c-bg);
}

.z-button:hover {
  filter: contrast(0.92);
}

.z-button:active {
  filter: contrast(0.84);
}

.z-button:disabled {
  background-color: initial;
  color: revert;
  cursor: not-allowed;
}

.button-main {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.3em;
}

.button-desc {
  margin-top: 0.15em;
  font-size: 0.75em;
  text-align: center;
  color: var(--c-text-2);
}
</style>
