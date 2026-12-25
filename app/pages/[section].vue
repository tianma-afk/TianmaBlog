<script setup lang="ts">
import { isSection, sections } from '~/data/library'

definePageMeta({ key: route => route.path })
const section = useRoute().params.section
if (!isSection(section)) throw createError({ statusCode: 404, fatal: true })
useSeoMeta({ title: `${sections[section].title} · 天马的书房`, description: sections[section].description })
</script>

<template>
  <BlogShell><PostList :section="section" /></BlogShell>
</template>
