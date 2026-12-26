<script setup lang="ts">
import { themeOptions, type ThemePreference } from '~/composables/useThemeMode'

const { preference, setPreference } = useThemeMode()
const entries = Object.entries(themeOptions) as [ThemePreference, { icon: string, tip: string }][]
</script>

<template>
  <div class="theme-toggle" role="group" aria-label="主题切换">
    <button
      v-for="[themeName, themeData] in entries"
      :key="themeName"
      type="button"
      :title="themeData.tip"
      :aria-label="themeData.tip"
      :aria-pressed="preference === themeName"
      :class="{ active: preference === themeName }"
      @click="setPreference(themeName)"
    >
      <ZIcon :name="themeData.icon" />
    </button>
  </div>
</template>

<style scoped>
.theme-toggle {
  display: flex;
  justify-content: center;
  gap: 3px;
  width: fit-content;
  margin: 0 auto;
  padding: 2px;
  border: 1px solid var(--c-border);
  border-radius: 1rem;
  background-color: var(--c-bg-2);
}

.theme-toggle > button {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4px 0.9rem;
  border-radius: 1rem;
  color: var(--c-text-2);
  transition: background-color 0.15s, color 0.15s, box-shadow 0.15s;
}

.theme-toggle > button:hover {
  background-color: var(--c-bg-soft);
  color: var(--c-text-1);
}

.theme-toggle > button.active {
  box-shadow: 0 0 0.5rem var(--ld-shadow);
  background-color: var(--ld-bg-card);
  color: var(--c-text-1);
  cursor: default;
}
</style>
