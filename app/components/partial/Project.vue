<script setup lang="ts">
const props = defineProps<{
  title: string
  github: string
  description?: string
  fallback?: {
    stars: number
    forks: number
    updatedAt: string
  }
}>()

interface RepoInfo {
  description: string
  updatedAt: string
  stars: number
  forks: number
}

const initRepo: RepoInfo = {
  description: props.description ?? '',
  updatedAt: props.fallback?.updatedAt ?? '',
  stars: props.fallback?.stars ?? 0,
  forks: props.fallback?.forks ?? 0,
}

const author = computed(() => props.github.split('/')[0] || '')
const authorAvatar = computed(() => `https://avatars-githubusercontent-webp.webp.se/${author.value}`)

const { data } = useLazyFetch<{ repo: RepoInfo }>(() => `https://ungh.cc/repos/${props.github}`, {
  server: false,
  default: () => ({ repo: initRepo }),
})

const repo = computed(() => data.value?.repo ?? initRepo)

const formattedDate = computed(() => {
  const raw = repo.value.updatedAt || initRepo.updatedAt
  if (!raw) return ''
  return raw.slice(0, 10)
})
</script>

<template>
  <ZRawLink class="project" :to="`https://github.com/${github}`">
    <div class="project-title">
      {{ title }}
    </div>

    <div class="project-stats">
      <span>
        <ZIcon name="ri:star-line" />
        {{ repo.stars }}
      </span>

      <span>
        <ZIcon name="ri:git-fork-line" />
        {{ repo.forks }}
      </span>

      <span v-if="formattedDate" class="project-date">
        <ZIcon name="ri:calendar-line" />
        <time :datetime="repo.updatedAt">{{ formattedDate }}</time>
      </span>
    </div>

    <div v-if="description || repo.description" class="project-description">
      {{ description || repo.description }}
    </div>

    <img class="project-author-avatar" :src="authorAvatar" :alt="author" loading="lazy">
  </ZRawLink>
</template>

<style scoped>
.project {
  display: flex;
  flex-direction: column;
  gap: 0.5em;
  position: relative;
  overflow: hidden;
  overflow: clip;
  padding: 1rem;
  border: 1px solid var(--c-border);
  border-radius: 0.5rem;
  background-color: var(--c-bg-1);
  transition: background-color 0.2s;
  z-index: 0;
}

.project:hover {
  background-color: var(--c-bg-2);
}

.project-title {
  font-size: 1.2rem;
  font-weight: bold;
  color: var(--c-text);
}

.project-author-avatar {
  position: absolute;
  opacity: 0.2;
  right: -1em;
  top: -5%;
  height: 110%;
  aspect-ratio: 1;
  border-radius: 50%;
  object-fit: cover;
  pointer-events: none;
  z-index: -1;
}

.project-stats {
  display: flex;
  flex-wrap: wrap;
  gap: 1em;
  font-size: 0.8em;
  color: var(--c-text-2);
  font-variant-numeric: tabular-nums;
}

.project-stats > span {
  display: inline-flex;
  align-items: center;
  gap: 0.25em;
}

.project-description {
  font-size: 0.85em;
  color: var(--c-text-2);
  line-height: 1.5;
}
</style>
