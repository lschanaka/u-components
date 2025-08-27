import { ref, computed, watch, onMounted, readonly } from 'vue'

export type ThemeMode = 'light' | 'dark' | 'auto'
export type CustomTheme = {
  name: string
  colors: {
    primary: string
    success: string
    warning: string
    error: string
    background: string
    surface: string
    text: string
    textSecondary: string
    border: string
  }
}

const STORAGE_KEY = 'u-vue-ui-theme'
const CUSTOM_THEMES_KEY = 'u-vue-ui-custom-themes'

// Global reactive state
const currentMode = ref<ThemeMode>('auto')
const customThemes = ref<CustomTheme[]>([])
const activeCustomTheme = ref<string | null>(null)
const isTransitioning = ref(false)

// System theme detection
const mediaQuery = typeof window !== 'undefined' 
  ? window.matchMedia('(prefers-color-scheme: dark)') 
  : null

const systemPrefersDark = ref(mediaQuery?.matches ?? false)

// Default themes
const defaultThemes: Record<string, CustomTheme> = {
  ocean: {
    name: 'Ocean',
    colors: {
      primary: '#0ea5e9',
      success: '#10b981',
      warning: '#f59e0b',
      error: '#ef4444',
      background: '#f8fafc',
      surface: '#ffffff',
      text: '#1e293b',
      textSecondary: '#64748b',
      border: '#e2e8f0'
    }
  },
  forest: {
    name: 'Forest',
    colors: {
      primary: '#059669',
      success: '#10b981',
      warning: '#d97706',
      error: '#dc2626',
      background: '#f0fdf4',
      surface: '#ffffff',
      text: '#1f2937',
      textSecondary: '#6b7280',
      border: '#d1fae5'
    }
  },
  sunset: {
    name: 'Sunset',
    colors: {
      primary: '#ea580c',
      success: '#16a34a',
      warning: '#ca8a04',
      error: '#dc2626',
      background: '#fff7ed',
      surface: '#ffffff',
      text: '#1f2937',
      textSecondary: '#6b7280',
      border: '#fed7aa'
    }
  },
  midnight: {
    name: 'Midnight',
    colors: {
      primary: '#3b82f6',
      success: '#10b981',
      warning: '#f59e0b',
      error: '#ef4444',
      background: '#0f172a',
      surface: '#1e293b',
      text: '#f1f5f9',
      textSecondary: '#94a3b8',
      border: '#334155'
    }
  }
}

export function useTheme() {
  // Computed values
  const isDark = computed(() => {
    if (activeCustomTheme.value) {
      const theme = getTheme(activeCustomTheme.value)
      return theme?.colors.background === '#0f172a' || theme?.name.toLowerCase().includes('dark')
    }
    return currentMode.value === 'dark' || 
           (currentMode.value === 'auto' && systemPrefersDark.value)
  })

  const currentTheme = computed(() => {
    if (activeCustomTheme.value) {
      return getTheme(activeCustomTheme.value)
    }
    return null
  })

  const availableThemes = computed(() => [
    ...Object.values(defaultThemes),
    ...customThemes.value
  ])

  // Theme management functions
  function setMode(mode: ThemeMode) {
    currentMode.value = mode
    activeCustomTheme.value = null
    saveToStorage()
    applyTheme()
  }

  function setCustomTheme(themeName: string) {
    const theme = getTheme(themeName)
    if (!theme) return

    activeCustomTheme.value = themeName
    currentMode.value = 'light' // Reset mode when using custom theme
    saveToStorage()
    applyTheme()
  }

  function getTheme(name: string): CustomTheme | undefined {
    return defaultThemes[name] || customThemes.value.find(t => t.name === name)
  }

  function addCustomTheme(theme: CustomTheme) {
    const exists = customThemes.value.some(t => t.name === theme.name)
    if (exists) {
      updateCustomTheme(theme)
    } else {
      customThemes.value.push(theme)
    }
    saveToStorage()
  }

  function updateCustomTheme(theme: CustomTheme) {
    const index = customThemes.value.findIndex(t => t.name === theme.name)
    if (index >= 0) {
      customThemes.value[index] = theme
      saveToStorage()
      if (activeCustomTheme.value === theme.name) {
        applyTheme()
      }
    }
  }

  function removeCustomTheme(themeName: string) {
    customThemes.value = customThemes.value.filter(t => t.name !== themeName)
    if (activeCustomTheme.value === themeName) {
      activeCustomTheme.value = null
      currentMode.value = 'auto'
    }
    saveToStorage()
    applyTheme()
  }

  function toggleMode() {
    if (activeCustomTheme.value) {
      activeCustomTheme.value = null
      currentMode.value = 'auto'
    } else {
      const modes: ThemeMode[] = ['light', 'dark', 'auto']
      const currentIndex = modes.indexOf(currentMode.value)
      const nextIndex = (currentIndex + 1) % modes.length
      setMode(modes[nextIndex])
    }
  }

  // Theme application
  function applyTheme() {
    if (isTransitioning.value) return
    
    isTransitioning.value = true
    document.documentElement.style.setProperty('--theme-transition-duration', '200ms')

    const theme = currentTheme.value
    const root = document.documentElement

    if (theme) {
      // Apply custom theme colors
      Object.entries(theme.colors).forEach(([key, value]) => {
        root.style.setProperty(`--color-${key}`, value)
      })
      
      // Set theme class
      root.classList.remove('light', 'dark')
      root.classList.add(theme.colors.background.startsWith('#0') ? 'dark' : 'light')
    } else {
      // Apply standard light/dark mode
      root.classList.remove('light', 'dark')
      root.classList.add(isDark.value ? 'dark' : 'light')
      
      // Reset custom properties
      const customProps = [
        '--color-primary', '--color-success', '--color-warning', '--color-error',
        '--color-background', '--color-surface', '--color-text', 
        '--color-textSecondary', '--color-border'
      ]
      customProps.forEach(prop => root.style.removeProperty(prop))
    }

    // Reset transition after animation
    setTimeout(() => {
      isTransitioning.value = false
      root.style.removeProperty('--theme-transition-duration')
    }, 200)
  }

  // Persistence
  function saveToStorage() {
    if (typeof window === 'undefined') return

    const themeData = {
      mode: currentMode.value,
      customTheme: activeCustomTheme.value,
      timestamp: Date.now()
    }
    
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(themeData))
      localStorage.setItem(CUSTOM_THEMES_KEY, JSON.stringify(customThemes.value))
    } catch (error) {
      console.warn('Failed to save theme to localStorage:', error)
    }
  }

  function loadFromStorage() {
    if (typeof window === 'undefined') return

    try {
      // Load theme preferences
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        const data = JSON.parse(stored)
        currentMode.value = data.mode || 'auto'
        activeCustomTheme.value = data.customTheme || null
      }

      // Load custom themes
      const storedThemes = localStorage.getItem(CUSTOM_THEMES_KEY)
      if (storedThemes) {
        customThemes.value = JSON.parse(storedThemes)
      }
    } catch (error) {
      console.warn('Failed to load theme from localStorage:', error)
      // Reset to defaults
      currentMode.value = 'auto'
      activeCustomTheme.value = null
      customThemes.value = []
    }
  }

  // System theme detection
  function setupSystemThemeListener() {
    if (!mediaQuery) return

    const updateSystemPreference = (e: MediaQueryListEvent) => {
      systemPrefersDark.value = e.matches
    }

    mediaQuery.addEventListener('change', updateSystemPreference)
    systemPrefersDark.value = mediaQuery.matches

    // Return cleanup function
    return () => mediaQuery.removeEventListener('change', updateSystemPreference)
  }

  // Theme generation utilities
  function generateThemeVariations(baseColors: Partial<CustomTheme['colors']>) {
    const defaults = defaultThemes.ocean.colors
    return {
      ...defaults,
      ...baseColors
    }
  }

  function validateTheme(theme: CustomTheme): boolean {
    const requiredColors = ['primary', 'success', 'warning', 'error', 'background', 'surface', 'text']
    return requiredColors.every(color => 
      theme.colors[color as keyof CustomTheme['colors']] && 
      /^#[0-9A-F]{6}$/i.test(theme.colors[color as keyof CustomTheme['colors']])
    )
  }

  // Export theme configuration
  function exportTheme(themeName?: string): string {
    const theme = themeName ? getTheme(themeName) : currentTheme.value
    if (!theme) return ''

    return JSON.stringify({
      version: '1.0.0',
      theme,
      exported: new Date().toISOString()
    }, null, 2)
  }

  // Import theme configuration
  function importTheme(themeJson: string): boolean {
    try {
      const data = JSON.parse(themeJson)
      if (!data.theme || !validateTheme(data.theme)) {
        throw new Error('Invalid theme format')
      }

      addCustomTheme(data.theme)
      return true
    } catch (error) {
      console.error('Failed to import theme:', error)
      return false
    }
  }

  // Initialize theme system
  function initialize() {
    loadFromStorage()
    const cleanup = setupSystemThemeListener()
    
    // Watch for changes and apply theme
    watch([currentMode, systemPrefersDark, activeCustomTheme], applyTheme, { immediate: true })

    return cleanup
  }

  return {
    // State
    currentMode: readonly(currentMode),
    isDark: readonly(isDark),
    currentTheme: readonly(currentTheme),
    availableThemes: readonly(availableThemes),
    customThemes: readonly(customThemes),
    isTransitioning: readonly(isTransitioning),
    systemPrefersDark: readonly(systemPrefersDark),

    // Actions
    setMode,
    setCustomTheme,
    toggleMode,
    addCustomTheme,
    updateCustomTheme,
    removeCustomTheme,
    getTheme,

    // Utilities
    generateThemeVariations,
    validateTheme,
    exportTheme,
    importTheme,
    initialize,

    // Default themes
    defaultThemes: readonly(defaultThemes)
  }
}