<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header -->
    <header class="bg-white border-b border-gray-200 sticky top-0 z-40">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-16">
          <div class="flex items-center">
            <h1 class="text-2xl font-bold text-gray-900">Vue UI Components</h1>
            <span class="ml-3 px-2 py-1 text-xs font-semibold text-primary-600 bg-primary-100 rounded-full">
              Documentation
            </span>
          </div>
          
          <div class="flex items-center space-x-4">
            <UInput 
              v-model="searchQuery"
              placeholder="Search components..."
              size="sm"
              class="w-64"
              clearable
            >
              <template #prepend>
                <SearchIcon class="h-4 w-4 text-gray-400" />
              </template>
            </UInput>
            
            <UButton variant="outline" size="sm" @click="toggleTheme">
              <ThemeIcon class="h-4 w-4 mr-1" />
              {{ currentMode === 'light' ? 'Light' : currentMode === 'dark' ? 'Dark' : 'Auto' }}
            </UButton>
          </div>
        </div>
      </div>
    </header>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div class="flex gap-8">
        <!-- Sidebar Navigation -->
        <aside class="w-80 flex-shrink-0 bg-white border-r border-gray-200">
          <div class="sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto">
            <!-- Search and Filters -->
            <div class="p-4 border-b border-gray-200 bg-gray-50">
              <div class="space-y-3">
                <!-- Search Input -->
                <div class="relative">
                  <UInput 
                    v-model="sidebarSearch"
                    placeholder="Search components..."
                    size="sm"
                    class="pl-8"
                  />
                  <SearchIcon class="absolute left-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <div v-if="sidebarSearch" class="absolute right-2 top-1/2 transform -translate-y-1/2">
                    <button @click="clearSearch" class="text-gray-400 hover:text-gray-600">
                      <XIcon class="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <!-- Quick Filters -->
                <div class="flex flex-wrap gap-1">
                  <button
                    v-for="filter in quickFilters"
                    :key="filter.key"
                    @click="toggleFilter(filter.key)"
                    :class="[
                      'px-2 py-1 text-xs rounded-full font-medium transition-colors',
                      activeFilters.includes(filter.key)
                        ? 'bg-blue-100 text-blue-700 border border-blue-200'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    ]"
                  >
                    {{ filter.label }}
                  </button>
                </div>

                <!-- Results Count -->
                <div v-if="sidebarSearch" class="text-xs text-gray-500">
                  {{ filteredResults.length }} result{{ filteredResults.length !== 1 ? 's' : '' }} found
                </div>
              </div>
            </div>

            <!-- Navigation Sections -->
            <nav class="p-4 space-y-1">
              <!-- Main Documentation Sections -->
              <div class="pb-4">
                <button
                  @click="toggleSection('documentation')"
                  class="flex items-center justify-between w-full text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3 hover:text-gray-700"
                >
                  <span>📚 Documentation</span>
                  <ChevronIcon :class="{ 'rotate-90': expandedSections.documentation }" class="w-3 h-3 transition-transform" />
                </button>
                <div v-show="expandedSections.documentation" class="space-y-1 ml-4">
                  <router-link to="/" class="nav-link text-left w-full" :class="{ active: $route.name === 'Home' }">
                    🏠 Home
                  </router-link>
                  <router-link to="/simple" class="nav-link text-left w-full" :class="{ active: $route.name === 'SimpleDocumentation' }">
                    📋 Simple Docs
                  </router-link>
                  <router-link to="/comprehensive" class="nav-link text-left w-full" :class="{ active: $route.name === 'ComprehensiveDocumentation' }">
                    📚 Full Documentation
                  </router-link>
                </div>
              </div>

              <!-- Getting Started -->
              <div class="pb-4">
                <button
                  @click="toggleSection('getting-started')"
                  class="flex items-center justify-between w-full text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3 hover:text-gray-700"
                >
                  <span>🚀 Getting Started</span>
                  <ChevronIcon :class="{ 'rotate-90': expandedSections['getting-started'] }" class="w-3 h-3 transition-transform" />
                </button>
                <div v-show="expandedSections['getting-started']" class="space-y-1 ml-4">
                  <router-link to="/installation" class="nav-link text-left w-full" :class="{ active: $route.name === 'Installation' }">
                    📦 Installation
                  </router-link>
                  <router-link to="/usage" class="nav-link text-left w-full" :class="{ active: $route.name === 'Usage' }">
                    ⚡ Basic Usage
                  </router-link>
                  <router-link to="/theming" class="nav-link text-left w-full" :class="{ active: $route.name === 'Theming' }">
                    🎨 Theming
                  </router-link>
                  <router-link to="/best-practices" class="nav-link text-left w-full" :class="{ active: $route.name === 'BestPractices' }">
                    📋 Best Practices
                  </router-link>
                </div>
              </div>

            <div class="pb-4">
              <h2 class="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">
                Form Components
              </h2>
              <div class="space-y-1">
                <router-link 
                  v-for="component in filteredFormComponents" 
                  :key="component.id" 
                  :to="`/components/${component.id}`"
                  class="nav-link flex items-center justify-between w-full text-left" 
                  :class="{ active: isComponentActive(component.id) }"
                >
                  <div class="flex items-center space-x-2">
                    <component v-if="component.icon" :is="component.icon" class="h-4 w-4" />
                    <span>{{ component.name }}</span>
                  </div>
                  <div class="flex items-center space-x-1">
                    <UBadge v-if="component.popular" size="xs" color="primary" variant="soft">Popular</UBadge>
                    <UBadge v-if="component.new" size="xs" color="success" variant="soft">New</UBadge>
                    <UBadge v-if="component.beta" size="xs" color="warning" variant="soft">Beta</UBadge>
                  </div>
                </router-link>
              </div>
            </div>

            <div class="pb-4">
              <h2 class="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">
                Advanced Components
              </h2>
              <div class="space-y-1">
                <router-link 
                  v-for="component in filteredAdvancedComponents" 
                  :key="component.id" 
                  :to="`/components/${component.id}`"
                  class="nav-link flex items-center justify-between w-full text-left" 
                  :class="{ active: isComponentActive(component.id) }"
                >
                  <div class="flex items-center space-x-2">
                    <component v-if="component.icon" :is="component.icon" class="h-4 w-4" />
                    <span>{{ component.name }}</span>
                  </div>
                  <div class="flex items-center space-x-1">
                    <UBadge v-if="component.popular" size="xs" color="primary" variant="soft">Popular</UBadge>
                    <UBadge v-if="component.new" size="xs" color="success" variant="soft">New</UBadge>
                    <UBadge v-if="component.beta" size="xs" color="warning" variant="soft">Beta</UBadge>
                  </div>
                </router-link>
              </div>
            </div>

            <div class="pb-4">
              <h2 class="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">
                Layout & Navigation
              </h2>
              <div class="space-y-1">
                <router-link 
                  v-for="component in filteredLayoutComponents" 
                  :key="component.id" 
                  :to="`/components/${component.id}`"
                  class="nav-link flex items-center justify-between w-full text-left" 
                  :class="{ active: isComponentActive(component.id) }"
                >
                  <div class="flex items-center space-x-2">
                    <component v-if="component.icon" :is="component.icon" class="h-4 w-4" />
                    <span>{{ component.name }}</span>
                  </div>
                  <div class="flex items-center space-x-1">
                    <UBadge v-if="component.popular" size="xs" color="primary" variant="soft">Popular</UBadge>
                    <UBadge v-if="component.new" size="xs" color="success" variant="soft">New</UBadge>
                    <UBadge v-if="component.beta" size="xs" color="warning" variant="soft">Beta</UBadge>
                  </div>
                </router-link>
              </div>
            </div>

            <div class="pb-4">
              <h2 class="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">
                Feedback & Display
              </h2>
              <div class="space-y-1">
                <router-link 
                  v-for="component in filteredFeedbackComponents" 
                  :key="component.id" 
                  :to="`/components/${component.id}`"
                  class="nav-link flex items-center justify-between w-full text-left" 
                  :class="{ active: isComponentActive(component.id) }"
                >
                  <div class="flex items-center space-x-2">
                    <component v-if="component.icon" :is="component.icon" class="h-4 w-4" />
                    <span>{{ component.name }}</span>
                  </div>
                  <div class="flex items-center space-x-1">
                    <UBadge v-if="component.popular" size="xs" color="primary" variant="soft">Popular</UBadge>
                    <UBadge v-if="component.new" size="xs" color="success" variant="soft">New</UBadge>
                    <UBadge v-if="component.beta" size="xs" color="warning" variant="soft">Beta</UBadge>
                  </div>
                </router-link>
              </div>
            </div>
            </nav>

            <!-- Footer with keyboard shortcuts -->
            <div class="p-4 border-t border-gray-200 bg-gray-50 text-xs text-gray-500">
              <div class="space-y-2">
                <div class="flex items-center justify-between">
                  <span>Keyboard Shortcuts:</span>
                  <button @click="showShortcuts = !showShortcuts" class="text-blue-600 hover:text-blue-700">
                    {{ showShortcuts ? 'Hide' : 'Show' }}
                  </button>
                </div>
                <div v-if="showShortcuts" class="space-y-1 text-xs">
                  <div class="flex justify-between">
                    <span>Search</span>
                    <kbd class="px-1 py-0.5 bg-gray-200 rounded">Ctrl+K</kbd>
                  </div>
                  <div class="flex justify-between">
                    <span>Toggle theme</span>
                    <kbd class="px-1 py-0.5 bg-gray-200 rounded">Ctrl+T</kbd>
                  </div>
                  <div class="flex justify-between">
                    <span>Go home</span>
                    <kbd class="px-1 py-0.5 bg-gray-200 rounded">Ctrl+H</kbd>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </aside>

        <!-- Main Content -->
        <main class="flex-1 min-w-0">
          <!-- Breadcrumb Navigation -->
          <nav v-if="$route.name !== 'Home'" class="mb-6 px-6 py-4 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
            <div class="flex items-center space-x-2 text-sm">
              <router-link to="/" class="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-200">
                Home
              </router-link>
              <ChevronRightIcon class="h-4 w-4 text-gray-400" />
              <span v-if="isComponentRoute" class="text-gray-500 dark:text-gray-400">Components</span>
              <ChevronRightIcon v-if="isComponentRoute" class="h-4 w-4 text-gray-400" />
              <span class="text-gray-900 dark:text-gray-100 font-medium">{{ currentPageTitle }}</span>
            </div>
          </nav>
          
          <!-- Router View -->
          <router-view />
        </main>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import { UInput, UButton, UBadge } from '@/index'
import { useTheme } from '@/composables/useTheme'
import { 
  formComponents, 
  advancedComponents, 
  layoutComponents, 
  feedbackComponents 
} from './data/componentCategories'

// Theme System
const {
  currentMode,
  isDark,
  currentTheme,
  toggleMode,
  initialize: initializeTheme
} = useTheme()

const route = useRoute()

// State
const searchQuery = ref('')
const sidebarSearch = ref('')
const showShortcuts = ref(false)
const activeFilters = ref([])

// Sidebar state
const expandedSections = ref({
  documentation: true,
  'getting-started': true,
  'form-components': true,
  'advanced-components': false,
  'layout-components': false,
  'feedback-components': false
})

// Icons
const SearchIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>`
}

const XIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>`
}

const ChevronIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" /></svg>`
}

const ThemeIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM7 3V1m0 18v2m8-10a4 4 0 00-4-4H9m0 0V3m0 4a4 4 0 004 4h2m-6 0a4 4 0 004 4v2" /></svg>`
}

const ChevronRightIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" /></svg>`
}

// Quick filters
const quickFilters = [
  { key: 'new', label: 'New' },
  { key: 'popular', label: 'Popular' },
  { key: 'form', label: 'Form' },
  { key: 'layout', label: 'Layout' },
  { key: 'feedback', label: 'Feedback' }
]

const allComponents = computed(() => [
  ...formComponents,
  ...advancedComponents,
  ...layoutComponents,
  ...feedbackComponents
])

// Filtering logic
const filteredFormComponents = computed(() => {
  return filterComponents(formComponents)
})

const filteredAdvancedComponents = computed(() => {
  return filterComponents(advancedComponents)
})

const filteredLayoutComponents = computed(() => {
  return filterComponents(layoutComponents)
})

const filteredFeedbackComponents = computed(() => {
  return filterComponents(feedbackComponents)
})

// Navigation helpers
const isComponentRoute = computed(() => 
  route.path.startsWith('/components/')
)

const currentPageTitle = computed(() => {
  if (isComponentRoute.value && route.params.component) {
    const component = allComponents.value.find(c => c.id === route.params.component)
    return component?.name || route.params.component
  }
  
  const pageTitles: Record<string, string> = {
    'Installation': 'Installation',
    'Usage': 'Basic Usage',
    'Theming': 'Theming',
    'BestPractices': 'Best Practices',
    'SimpleDocumentation': 'Simple Documentation',
    'ComprehensiveDocumentation': 'Full Documentation'
  }
  
  return pageTitles[route.name as string] || route.name
})

const filteredResults = computed(() => {
  return filterComponents(allComponents.value)
})

function filterComponents(components: any[]) {
  let filtered = components
  
  // Search filter
  if (sidebarSearch.value) {
    const searchTerm = sidebarSearch.value.toLowerCase()
    filtered = filtered.filter(component =>
      component.name.toLowerCase().includes(searchTerm) ||
      component.tags?.some((tag: string) => tag.toLowerCase().includes(searchTerm))
    )
  }
  
  // Quick filters
  if (activeFilters.value.length > 0) {
    filtered = filtered.filter(component => {
      return activeFilters.value.some(filter => {
        if (filter === 'new') return component.new
        if (filter === 'popular') return component.popular
        if (filter === 'form') return component.tags?.includes('form')
        if (filter === 'layout') return component.tags?.includes('container') || component.tags?.includes('layout')
        if (filter === 'feedback') return component.tags?.includes('feedback') || component.tags?.includes('message')
        return false
      })
    })
  }
  
  return filtered
}

function isComponentActive(componentId: string): boolean {
  return route.path === `/components/${componentId}`
}

function toggleTheme() {
  toggleMode()
}

function toggleSection(section: string) {
  expandedSections.value[section] = !expandedSections.value[section]
}

function toggleFilter(filterKey: string) {
  const index = activeFilters.value.indexOf(filterKey)
  if (index > -1) {
    activeFilters.value.splice(index, 1)
  } else {
    activeFilters.value.push(filterKey)
  }
}

function clearSearch() {
  sidebarSearch.value = ''
}

// Keyboard shortcuts
function handleKeyboardShortcuts(event: KeyboardEvent) {
  if (event.ctrlKey || event.metaKey) {
    switch (event.key) {
      case 'k':
        event.preventDefault()
        const searchInput = document.querySelector('input[placeholder*="Search"]') as HTMLInputElement
        searchInput?.focus()
        break
      case 't':
        event.preventDefault()
        toggleTheme()
        break
      case 'h':
        event.preventDefault()
        // Use router to navigate
        break
    }
  }
}

// Initialize theme system
onMounted(() => {
  initializeTheme()
  document.addEventListener('keydown', handleKeyboardShortcuts)
})

onUnmounted(() => {
  document.removeEventListener('keydown', handleKeyboardShortcuts)
})
</script>

<style scoped>
.nav-link {
  @apply block px-3 py-2 text-sm font-medium text-gray-700 rounded-md hover:text-gray-900 hover:bg-gray-100 transition-colors duration-200;
}

.nav-link.active {
  @apply text-primary-600 bg-primary-50;
}

.prose {
  @apply text-gray-700;
}

.prose h1 {
  @apply text-3xl font-bold text-gray-900 mb-6;
}

.prose h2 {
  @apply text-2xl font-semibold text-gray-900 mt-8 mb-4;
}

.prose h3 {
  @apply text-xl font-semibold text-gray-900 mt-6 mb-3;
}

.prose p {
  @apply mb-4 leading-relaxed;
}
</style>