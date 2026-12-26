<script setup lang="ts">
const { isCvHost } = useSiteLinks()
</script>

<template>
  <ResumeDocument v-if="isCvHost" />
  <HomePage v-else />
</template>
