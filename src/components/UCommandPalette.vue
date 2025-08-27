<template>
  <UModal v-model="isOpen" size="lg" :close-on-outside="false">
    <div class="command-palette">
      <!-- Search Input -->
      <div class="border-b border-gray-200 dark:border-gray-700 p-4">
        <div class="relative">
          <SearchIcon class="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            ref="searchInput"
            v-model="query"
            type="text"
            placeholder="Type a command or search..."
            class="w-full pl-10 pr-4 py-3 text-lg bg-transparent border-none outline-none text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400"
            @keydown="handleKeydown"
            autofocus
          />
        </div>
      </div>

      <!-- Results -->
      <div class="max-h-96 overflow-y-auto">
        <!-- Commands -->
        <div v-if="filteredCommands.length > 0" class="p-2">
          <div v-if="query" class="px-2 py-1.5 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
            Commands
          </div>
          <button
            v-for="(command, index) in filteredCommands"
            :key="`command-${command.id}`"
            :ref="el => setItemRef(el, `command-${index}`)"
            :class="[
              'w-full text-left px-3 py-2 rounded-md flex items-center space-x-3 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors',
              selectedIndex === index ? 'bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300' : 'text-gray-900 dark:text-gray-100'
            ]"
            @click="executeCommand(command)"
            @mouseenter="selectedIndex = index"
          >
            <div :class="['flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center', command.color ? `bg-${command.color}-100 text-${command.color}-600` : 'bg-gray-100 text-gray-600']">
              <component :is="command.icon" class="h-4 w-4" />
            </div>
            <div class="flex-1 min-w-0">
              <p class="text-sm font-medium">{{ command.title }}</p>
              <p v-if="command.subtitle" class="text-xs text-gray-500 dark:text-gray-400 truncate">{{ command.subtitle }}</p>
            </div>
            <div v-if="command.hotkey" class="flex-shrink-0 flex space-x-1">
              <kbd
                v-for="key in command.hotkey.split('+')"
                :key="key"
                class="inline-flex items-center px-1.5 py-0.5 rounded text-xs font-mono bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400"
              >
                {{ key }}
              </kbd>
            </div>
          </button>
        </div>

        <!-- Recent Items -->
        <div v-if="filteredRecent.length > 0 && !query" class="p-2">
          <div class="px-2 py-1.5 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
            Recent
          </div>
          <button
            v-for="(item, index) in filteredRecent"
            :key="`recent-${item.id}`"
            :ref="el => setItemRef(el, `recent-${index}`)"
            :class="[
              'w-full text-left px-3 py-2 rounded-md flex items-center space-x-3 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors',
              selectedIndex === filteredCommands.length + index ? 'bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300' : 'text-gray-900 dark:text-gray-100'
            ]"
            @click="selectRecent(item)"
            @mouseenter="selectedIndex = filteredCommands.length + index"
          >
            <div class="flex-shrink-0 w-8 h-8 rounded-lg bg-gray-100 dark:bg-gray-700 flex items-center justify-center">
              <ClockIcon class="h-4 w-4 text-gray-500 dark:text-gray-400" />
            </div>
            <div class="flex-1 min-w-0">
              <p class="text-sm font-medium">{{ item.title }}</p>
              <p v-if="item.subtitle" class="text-xs text-gray-500 dark:text-gray-400 truncate">{{ item.subtitle }}</p>
            </div>
          </button>
        </div>

        <!-- Search Results -->
        <div v-if="filteredSearchResults.length > 0 && query" class="p-2">
          <div class="px-2 py-1.5 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
            Search Results
          </div>
          <button
            v-for="(result, index) in filteredSearchResults"
            :key="`result-${result.id}`"
            :ref="el => setItemRef(el, `result-${index}`)"
            :class="[
              'w-full text-left px-3 py-2 rounded-md flex items-center space-x-3 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors',
              selectedIndex === filteredCommands.length + index ? 'bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300' : 'text-gray-900 dark:text-gray-100'
            ]"
            @click="selectSearchResult(result)"
            @mouseenter="selectedIndex = filteredCommands.length + index"
          >
            <div class="flex-shrink-0 w-8 h-8 rounded-lg bg-gray-100 dark:bg-gray-700 flex items-center justify-center">
              <component :is="result.icon || DocumentIcon" class="h-4 w-4 text-gray-500 dark:text-gray-400" />
            </div>
            <div class="flex-1 min-w-0">
              <p class="text-sm font-medium" v-html="highlightMatch(result.title, query)"></p>
              <p v-if="result.subtitle" class="text-xs text-gray-500 dark:text-gray-400 truncate" v-html="highlightMatch(result.subtitle, query)"></p>
            </div>
            <div v-if="result.badge" class="flex-shrink-0">
              <UBadge size="sm" :color="result.badgeColor || 'gray'">{{ result.badge }}</UBadge>
            </div>
          </button>
        </div>

        <!-- Empty State -->
        <div v-if="totalResults === 0" class="p-8 text-center">
          <SearchIcon class="mx-auto h-12 w-12 text-gray-400 dark:text-gray-600" />
          <h3 class="mt-2 text-sm font-medium text-gray-900 dark:text-gray-100">No results found</h3>
          <p class="mt-1 text-sm text-gray-500 dark:text-gray-400">
            {{ query ? `No results for "${query}"` : 'Start typing to search commands and content' }}
          </p>
        </div>
      </div>

      <!-- Footer -->
      <div class="border-t border-gray-200 dark:border-gray-700 px-4 py-2 bg-gray-50 dark:bg-gray-800">
        <div class="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
          <div class="flex items-center space-x-4">
            <div class="flex items-center space-x-1">
              <kbd class="px-1.5 py-0.5 bg-white dark:bg-gray-700 rounded border border-gray-200 dark:border-gray-600">↑↓</kbd>
              <span>navigate</span>
            </div>
            <div class="flex items-center space-x-1">
              <kbd class="px-1.5 py-0.5 bg-white dark:bg-gray-700 rounded border border-gray-200 dark:border-gray-600">↵</kbd>
              <span>select</span>
            </div>
            <div class="flex items-center space-x-1">
              <kbd class="px-1.5 py-0.5 bg-white dark:bg-gray-700 rounded border border-gray-200 dark:border-gray-600">esc</kbd>
              <span>close</span>
            </div>
          </div>
          <div v-if="query" class="text-right">
            {{ totalResults }} result{{ totalResults !== 1 ? 's' : '' }}
          </div>
        </div>
      </div>
    </div>
  </UModal>
</template>

<script setup lang="ts">
import { ref, computed, watch, nextTick, onMounted, onUnmounted } from 'vue'
import { UModal, UBadge } from '@/index'

interface Command {
  id: string
  title: string
  subtitle?: string
  icon: any
  color?: string
  hotkey?: string
  handler: () => void
  keywords?: string[]
}

interface SearchResult {
  id: string
  title: string
  subtitle?: string
  icon?: any
  badge?: string
  badgeColor?: string
  url?: string
  data?: any
}

interface RecentItem {
  id: string
  title: string
  subtitle?: string
  timestamp: number
  data?: any
}

interface Props {
  modelValue: boolean
  commands?: Command[]
  searchResults?: SearchResult[]
  placeholder?: string
  maxResults?: number
  showRecent?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  commands: () => [],
  searchResults: () => [],
  placeholder: 'Type a command or search...',
  maxResults: 50,
  showRecent: true
})

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  'command': [command: Command]
  'search': [query: string]
  'select': [result: SearchResult]
}>()

// State
const query = ref('')
const selectedIndex = ref(0)
const itemRefs = ref<Record<string, HTMLElement>>({})
const searchInput = ref<HTMLInputElement>()
const recent = ref<RecentItem[]>([])

// Computed
const isOpen = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value)
})

const filteredCommands = computed(() => {
  if (!query.value) return []
  
  const q = query.value.toLowerCase()
  return props.commands.filter(command => 
    command.title.toLowerCase().includes(q) ||
    command.subtitle?.toLowerCase().includes(q) ||
    command.keywords?.some(keyword => keyword.toLowerCase().includes(q))
  ).slice(0, props.maxResults)
})

const filteredSearchResults = computed(() => {
  if (!query.value) return []
  
  const q = query.value.toLowerCase()
  return props.searchResults.filter(result =>
    result.title.toLowerCase().includes(q) ||
    result.subtitle?.toLowerCase().includes(q)
  ).slice(0, props.maxResults)
})

const filteredRecent = computed(() => {
  if (!props.showRecent) return []
  
  return recent.value
    .sort((a, b) => b.timestamp - a.timestamp)
    .slice(0, 5)
})

const totalResults = computed(() => 
  filteredCommands.value.length + 
  (query.value ? filteredSearchResults.value.length : filteredRecent.value.length)
)

// Methods
function setItemRef(el: Element | null, key: string) {
  if (el) {
    itemRefs.value[key] = el as HTMLElement
  } else {
    delete itemRefs.value[key]
  }
}

function handleKeydown(event: KeyboardEvent) {
  switch (event.key) {
    case 'ArrowDown':
      event.preventDefault()
      selectedIndex.value = Math.min(selectedIndex.value + 1, totalResults.value - 1)
      scrollToSelected()
      break
      
    case 'ArrowUp':
      event.preventDefault()
      selectedIndex.value = Math.max(selectedIndex.value - 1, 0)
      scrollToSelected()
      break
      
    case 'Enter':
      event.preventDefault()
      selectCurrentItem()
      break
      
    case 'Escape':
      event.preventDefault()
      close()
      break
  }
}

function scrollToSelected() {
  nextTick(() => {
    const selectedEl = getSelectedElement()
    if (selectedEl) {
      selectedEl.scrollIntoView({ block: 'nearest' })
    }
  })
}

function getSelectedElement(): HTMLElement | null {
  const commandsLength = filteredCommands.value.length
  
  if (selectedIndex.value < commandsLength) {
    return itemRefs.value[`command-${selectedIndex.value}`] || null
  } else if (query.value) {
    return itemRefs.value[`result-${selectedIndex.value - commandsLength}`] || null
  } else {
    return itemRefs.value[`recent-${selectedIndex.value - commandsLength}`] || null
  }
}

function selectCurrentItem() {
  const commandsLength = filteredCommands.value.length
  
  if (selectedIndex.value < commandsLength) {
    executeCommand(filteredCommands.value[selectedIndex.value])
  } else if (query.value && filteredSearchResults.value.length > 0) {
    const resultIndex = selectedIndex.value - commandsLength
    if (filteredSearchResults.value[resultIndex]) {
      selectSearchResult(filteredSearchResults.value[resultIndex])
    }
  } else if (!query.value && filteredRecent.value.length > 0) {
    const recentIndex = selectedIndex.value - commandsLength
    if (filteredRecent.value[recentIndex]) {
      selectRecent(filteredRecent.value[recentIndex])
    }
  }
}

function executeCommand(command: Command) {
  addToRecent({
    id: command.id,
    title: command.title,
    subtitle: command.subtitle,
    timestamp: Date.now()
  })
  
  emit('command', command)
  command.handler()
  close()
}

function selectSearchResult(result: SearchResult) {
  addToRecent({
    id: result.id,
    title: result.title,
    subtitle: result.subtitle,
    timestamp: Date.now(),
    data: result.data
  })
  
  emit('select', result)
  close()
}

function selectRecent(item: RecentItem) {
  item.timestamp = Date.now() // Update timestamp
  close()
}

function addToRecent(item: RecentItem) {
  // Remove existing item if present
  const existingIndex = recent.value.findIndex(r => r.id === item.id)
  if (existingIndex > -1) {
    recent.value.splice(existingIndex, 1)
  }
  
  // Add to beginning
  recent.value.unshift(item)
  
  // Keep only last 20 items
  recent.value = recent.value.slice(0, 20)
  
  // Save to localStorage
  try {
    localStorage.setItem('u-command-palette-recent', JSON.stringify(recent.value))
  } catch (error) {
    console.warn('Failed to save recent items to localStorage:', error)
  }
}

function loadRecent() {
  try {
    const stored = localStorage.getItem('u-command-palette-recent')
    if (stored) {
      recent.value = JSON.parse(stored)
    }
  } catch (error) {
    console.warn('Failed to load recent items from localStorage:', error)
  }
}

function close() {
  isOpen.value = false
}

function highlightMatch(text: string, query: string): string {
  if (!query) return text
  
  const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi')
  return text.replace(regex, '<mark class="bg-yellow-200 dark:bg-yellow-800">$1</mark>')
}

// Global keyboard shortcut
function handleGlobalKeydown(event: KeyboardEvent) {
  // Cmd/Ctrl + K
  if ((event.metaKey || event.ctrlKey) && event.key === 'k') {
    event.preventDefault()
    isOpen.value = true
  }
}

// Watch for search changes
watch(query, (newQuery) => {
  selectedIndex.value = 0
  if (newQuery) {
    emit('search', newQuery)
  }
})

// Reset when modal opens/closes
watch(isOpen, (newValue) => {
  if (newValue) {
    query.value = ''
    selectedIndex.value = 0
    nextTick(() => {
      searchInput.value?.focus()
    })
  }
})

// Lifecycle
onMounted(() => {
  loadRecent()
  document.addEventListener('keydown', handleGlobalKeydown)
})

onUnmounted(() => {
  document.removeEventListener('keydown', handleGlobalKeydown)
})

// Icons
const SearchIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>`
}

const ClockIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>`
}

const DocumentIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>`
}
</script>

<style scoped>
.command-palette {
  @apply bg-white dark:bg-gray-900 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700;
}

:deep(mark) {
  @apply bg-yellow-200 dark:bg-yellow-800 text-gray-900 dark:text-gray-100;
}
</style>