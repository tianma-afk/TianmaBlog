<script setup lang="ts">
import { siteConfig } from '~/data/site'

const props = defineProps<{
  active?: string
}>()

const route = useRoute()
const sidebar = useSidebar()
const { resumeHref } = useSiteLinks()

interface NavItem {
  icon: string
  text: string
  url: string
  match?: (path: string) => boolean
}

const navGroups = computed<{ title: string, items: NavItem[] }[]>(() => [
  {
    title: '',
    items: [
      { icon: 'ri:id-card-line', text: '简介', url: '/', match: path => path === '/' },
      { icon: 'ri:quill-pen-line', text: '文章', url: '/article', match: path => path === '/article' || path.startsWith('/posts/') },
      { icon: 'ri:code-line', text: '项目', url: '/project', match: path => path === '/project' },
      { icon: 'ri:history-line', text: '日志', url: '/log', match: path => path === '/log' },
      { icon: 'ri:file-user-line', text: '简历', url: resumeHref, match: path => path === '/resume' },
    ],
  },
  {
    title: '社交',
    items: [
      { icon: 'ri:github-line', text: 'GitHub', url: siteConfig.author.github },
      { icon: 'ri:mail-line', text: siteConfig.author.email, url: `mailto:${siteConfig.author.email}` },
    ],
  },
])

function isItemActive(item: NavItem) {
  if (props.active) return props.active === item.url
  return item.match ? item.match(route.path) : false
}
</script>

<template>
  <aside id="z-sidebar" :class="{ show: sidebar.isOpen.value }">
    <header class="aside-header">
      <NuxtLink class="aside-brand" to="/" @click="sidebar.close()">
        <img class="brand-logo brand-logo-light" src="/logo.png" width="48" height="20" alt="sun">
        <img class="brand-logo brand-logo-dark" src="/logo-dark.png" width="48" height="20" alt="sun">
        <span>{{ siteConfig.title }}</span>
      </NuxtLink>
      <button type="button" class="close-sidebar" aria-label="关闭侧边栏" @click="sidebar.close()">
        <ZIcon name="ri:close-line" />
      </button>
    </header>

    <nav class="aside-nav" aria-label="主导航">
      <template v-for="(group, groupIndex) in navGroups" :key="groupIndex">
        <h2 v-if="group.title">
          {{ group.title }}
        </h2>
        <menu>
          <li v-for="item in group.items" :key="item.text">
            <ZRawLink
              v-slot="{ external }"
              :to="item.url"
              class="aside-nav-item"
              :class="{ 'is-active': isItemActive(item) }"
              @click="sidebar.close()"
            >
              <ZIcon :name="item.icon" class="nav-icon" />
              <span class="nav-text">{{ item.text }}</span>
              <ZIcon v-if="external" class="external-tip" name="ri:arrow-right-up-line" />
            </ZRawLink>
          </li>
        </menu>
      </template>
    </nav>

    <footer class="aside-footer">
      <ZThemeToggle />
      <span>© {{ siteConfig.copyrightYear }} {{ siteConfig.title }}</span>
    </footer>
  </aside>

  <Transition name="fade">
    <div v-if="sidebar.isOpen.value" id="z-sidebar-bgmask" @click="sidebar.close()" />
  </Transition>
</template>

<style scoped>
#z-sidebar {
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  width: 240px;
  border-right: 1px solid var(--c-border);
  background-color: var(--c-bg-1);
}

.close-sidebar {
  display: none;
  padding: 0.25rem;
  border-radius: 0.35rem;
  color: var(--c-text-2);
}

.close-sidebar:hover {
  background-color: var(--c-bg-soft);
  color: var(--c-text);
}

@media (max-width: 768px) {
  #z-sidebar {
    position: fixed;
    inset: 0 auto 0 0;
    width: 300px;
    max-width: 85vw;
    height: 100%;
    transform: translateX(-100%);
    transition: transform 0.2s;
    z-index: 30;
  }

  #z-sidebar.show {
    box-shadow: 0 0 1.2rem var(--ld-shadow);
    transform: none;
  }

  #z-sidebar.show .close-sidebar {
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }
}

#z-sidebar-bgmask {
  position: fixed;
  inset: 0;
  background-color: rgb(0 0 0 / 25%);
  backdrop-filter: blur(2px);
  transition: opacity 0.2s;
  z-index: 20;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

@media (min-width: 769px) {
  #z-sidebar-bgmask {
    display: none;
  }
}

.aside-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-shrink: 0;
  height: 48px;
  padding-inline: 1rem;
  font-weight: 600;
}

.aside-brand {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  color: var(--c-text);
}

.brand-logo {
  display: block;
  height: 19px;
  width: auto;
  flex-shrink: 0;
}

.aside-nav {
  flex-grow: 1;
  overflow: auto;
  padding: 0.25rem 5%;
  font-size: 0.92rem;
}

.aside-nav h2 {
  margin: 1.6rem 0 0.6rem 1rem;
  font-size: 0.85rem;
  font-weight: 500;
  color: var(--c-text-2);
}

.aside-nav li {
  margin: 0.35em 0;
}

.aside-nav-item {
  display: flex;
  align-items: center;
  gap: 0.6em;
  padding: 0.55em 0.95em;
  border-radius: 0.5em;
  color: var(--c-text-1);
  transition: background-color 0.2s, color 0.2s;
}

.aside-nav-item:hover,
.aside-nav-item.is-active {
  background-color: var(--c-bg-soft);
  color: var(--c-text);
}

.aside-nav-item.is-active::after {
  content: '⦁';
  width: 1em;
  text-align: center;
  color: var(--c-text-3);
}

.nav-icon {
  font-size: 1.25em;
}

.nav-text {
  flex-grow: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.external-tip {
  opacity: 0.55;
  font-size: 1em;
}

.aside-footer {
  display: grid;
  gap: 0.25rem;
  padding: 1rem;
  font-size: 0.78rem;
  text-align: center;
  color: var(--c-text-2);
}

.aside-footer :deep(.theme-toggle) {
  margin-bottom: 0.65rem;
}

.aside-footer a:hover {
  color: var(--c-primary);
}
</style>
