<script setup lang="ts">
defineProps<{
  active?: string
  headerText?: string
}>()
</script>

<template>
  <div id="z-root">
    <ZSidebar :active="active" />
    <div class="content">
      <ZHeader :header-text="headerText" />
      <main>
        <slot />
      </main>
    </div>
  </div>
</template>

<style scoped>
#z-root {
  display: flex;
  justify-content: center;
  min-height: 100vh;
  height: 100vh;
  height: 100dvh;
  overflow: hidden;
  background-color: var(--c-bg);
  color: var(--c-text-1);
}

.content {
  flex-grow: 1;
  min-width: 0;
  overflow-y: auto;
  overflow-x: hidden;
  position: relative;
  isolation: isolate;
}

.content > main {
  padding: 0.75rem 5vw 3rem;
}
</style>
