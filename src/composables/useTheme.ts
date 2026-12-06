import { onMounted, onUnmounted, ref } from 'vue'

export type ThemeMode = 'light' | 'dark'

const STORAGE_KEY = 'portfolio-theme'

function readStoredTheme(): ThemeMode | null {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    return saved === 'light' || saved === 'dark' ? saved : null
  } catch {
    return null
  }
}

function writeStoredTheme(theme: ThemeMode): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, theme)
  } catch {
    return
  }
}

function getSystemTheme(): ThemeMode {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return 'light'
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

/**
 * Manages the e-paper light/dark theme with system preference fallback
 * and safe localStorage persistence.
 */
export function useTheme() {
  const theme = ref<ThemeMode>('light')
  let mediaQuery: MediaQueryList | null = null

  function applyTheme(nextTheme: ThemeMode): void {
    theme.value = nextTheme
    if (typeof document !== 'undefined') {
      document.documentElement.dataset.theme = nextTheme
    }
  }

  function handleSystemChange(event: MediaQueryListEvent): void {
    if (readStoredTheme() === null) {
      applyTheme(event.matches ? 'dark' : 'light')
    }
  }

  function toggleTheme(): void {
    const nextTheme: ThemeMode = theme.value === 'dark' ? 'light' : 'dark'
    writeStoredTheme(nextTheme)
    applyTheme(nextTheme)
  }

  onMounted(() => {
    const stored = readStoredTheme()
    applyTheme(stored ?? getSystemTheme())

    if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
      mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
      mediaQuery.addEventListener('change', handleSystemChange)
    }
  })

  onUnmounted(() => {
    mediaQuery?.removeEventListener('change', handleSystemChange)
  })

  return {
    theme,
    toggleTheme,
  }
}
