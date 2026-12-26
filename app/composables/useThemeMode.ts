export type ThemePreference = 'light' | 'system' | 'dark'

const STORAGE_KEY = 'tianma-theme'

export const themeOptions: Record<ThemePreference, { icon: string, tip: string }> = {
  light: {
    icon: 'ri:sun-line',
    tip: '浅色模式',
  },
  system: {
    icon: 'ri:tv-2-line',
    tip: '跟随系统',
  },
  dark: {
    icon: 'ri:moon-line',
    tip: '深色模式',
  },
}

function applyThemeClass(preference: ThemePreference) {
  if (!import.meta.client) return
  const root = document.documentElement
  root.classList.remove('light', 'dark')
  if (preference === 'light' || preference === 'dark') {
    root.classList.add(preference)
  }
}

export function useThemeMode() {
  const preference = useState<ThemePreference>('theme-preference', () => 'system')
  const initialized = useState('theme-initialized', () => false)

  onMounted(() => {
    if (!initialized.value) {
      initialized.value = true
      try {
        const stored = localStorage.getItem(STORAGE_KEY)
        if (stored === 'light' || stored === 'dark' || stored === 'system') {
          preference.value = stored
        }
      }
      catch {
        // Ignore storage errors in restricted environments.
      }
    }
    applyThemeClass(preference.value)
  })

  function setPreference(next: ThemePreference) {
    preference.value = next
    applyThemeClass(next)
    if (import.meta.client) {
      try {
        if (next === 'system') {
          localStorage.removeItem(STORAGE_KEY)
        }
        else {
          localStorage.setItem(STORAGE_KEY, next)
        }
      }
      catch {
        // Ignore storage errors in restricted environments.
      }
    }
  }

  return {
    preference,
    setPreference,
  }
}
