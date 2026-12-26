<script setup lang="ts">
defineProps<{
  headerText?: string
}>()

const sidebar = useSidebar()
</script>

<template>
  <header id="z-header">
    <button
      id="toggle-sidebar"
      type="button"
      aria-label="切换侧边栏"
      :aria-expanded="sidebar.isOpen.value"
      @click="sidebar.toggle()"
    >
      <ZIcon name="ri:sidebar-unfold-line" />
    </button>
    <span class="header-text">{{ headerText }}</span>
  </header>
</template>

<style scoped>
#z-header {
  display: flex;
  align-items: center;
  position: sticky;
  top: 0;
  height: 48px;
  padding: 0 0.75rem;
  background-color: var(--c-bg-a80);
  backdrop-filter: blur(1rem);
  font-weight: 600;
  color: var(--c-text);
  z-index: 10;
}

.header-text {
  flex-grow: 1;
  padding: 0 0.6rem;
  font-size: 0.95rem;
}

#toggle-sidebar {
  display: none;
  align-items: center;
  justify-content: center;
  padding: 0.3rem;
  border-radius: 0.35rem;
  font-size: 1.15rem;
  color: var(--c-text-1);
}

#toggle-sidebar:hover {
  background-color: var(--c-bg-soft);
}

@media (max-width: 768px) {
  #toggle-sidebar {
    display: inline-flex;
  }
}
</style>
