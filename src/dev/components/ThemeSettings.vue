<template>
  <div class="theme-settings">
    <!-- Theme Mode Selection -->
    <div class="mb-8">
      <h3 class="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">Theme Mode</h3>
      <div class="grid grid-cols-3 gap-3">
        <button
          v-for="mode in modes"
          :key="mode.value"
          @click="setMode(mode.value)"
          :class="[
            'flex flex-col items-center p-4 border-2 rounded-lg transition-all',
            currentMode === mode.value
              ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
              : 'border-gray-200 dark:border-gray-700 hover:border-primary-300'
          ]"
        >
          <component :is="mode.icon" class="h-6 w-6 mb-2" />
          <span class="font-medium text-sm">{{ mode.label }}</span>
          <span class="text-xs text-gray-500 dark:text-gray-400 mt-1 text-center">
            {{ mode.description }}
          </span>
        </button>
      </div>
    </div>

    <!-- Theme Presets -->
    <div class="mb-8">
      <h3 class="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">Theme Presets</h3>
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <button
          v-for="theme in availableThemes"
          :key="theme.name"
          @click="setCustomTheme(theme.name)"
          :class="[
            'relative p-4 rounded-lg border-2 transition-all group',
            currentTheme?.name === theme.name
              ? 'border-primary-500'
              : 'border-gray-200 dark:border-gray-700 hover:border-primary-300'
          ]"
        >
          <!-- Theme Preview -->
          <div class="flex space-x-1 mb-3">
            <div
              class="w-4 h-4 rounded-full"
              :style="{ backgroundColor: theme.colors.primary }"
            />
            <div
              class="w-4 h-4 rounded-full"
              :style="{ backgroundColor: theme.colors.success }"
            />
            <div
              class="w-4 h-4 rounded-full"
              :style="{ backgroundColor: theme.colors.warning }"
            />
            <div
              class="w-4 h-4 rounded-full"
              :style="{ backgroundColor: theme.colors.error }"
            />
          </div>
          
          <div class="text-sm font-medium text-gray-900 dark:text-gray-100">
            {{ theme.name }}
          </div>
          
          <!-- Active indicator -->
          <div
            v-if="currentTheme?.name === theme.name"
            class="absolute -top-1 -right-1 w-4 h-4 bg-primary-500 rounded-full flex items-center justify-center"
          >
            <CheckIcon class="h-2.5 w-2.5 text-white" />
          </div>
        </button>
      </div>
    </div>

    <!-- Custom Theme Creator -->
    <div class="mb-8">
      <div class="flex items-center justify-between mb-4">
        <h3 class="text-lg font-semibold text-gray-900 dark:text-gray-100">Custom Themes</h3>
        <UButton
          size="sm"
          variant="outline"
          @click="showThemeCreator = !showThemeCreator"
        >
          {{ showThemeCreator ? 'Cancel' : 'Create Theme' }}
        </UButton>
      </div>

      <!-- Theme Creator Form -->
      <div
        v-if="showThemeCreator"
        class="p-6 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700"
      >
        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Theme Name
            </label>
            <UInput
              v-model="newTheme.name"
              placeholder="My Custom Theme"
            />
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div v-for="(color, key) in newTheme.colors" :key="key">
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 capitalize">
                {{ key.replace(/([A-Z])/g, ' $1').trim() }}
              </label>
              <div class="flex space-x-2">
                <UColorPicker v-model="newTheme.colors[key]" />
                <UInput
                  v-model="newTheme.colors[key]"
                  class="flex-1"
                  placeholder="#000000"
                />
              </div>
            </div>
          </div>

          <div class="flex justify-end space-x-3 pt-4">
            <UButton
              variant="ghost"
              @click="resetThemeCreator"
            >
              Reset
            </UButton>
            <UButton
              color="primary"
              @click="saveCustomTheme"
              :disabled="!isValidTheme"
            >
              Save Theme
            </UButton>
          </div>
        </div>
      </div>

      <!-- Custom Themes List -->
      <div v-if="customThemes.length > 0" class="mt-4">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div
            v-for="theme in customThemes"
            :key="theme.name"
            class="flex items-center justify-between p-3 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700"
          >
            <div class="flex items-center space-x-3">
              <div class="flex space-x-1">
                <div
                  class="w-3 h-3 rounded-full"
                  :style="{ backgroundColor: theme.colors.primary }"
                />
                <div
                  class="w-3 h-3 rounded-full"
                  :style="{ backgroundColor: theme.colors.success }"
                />
              </div>
              <span class="font-medium text-sm">{{ theme.name }}</span>
            </div>
            <div class="flex items-center space-x-1">
              <UButton
                size="xs"
                variant="ghost"
                @click="setCustomTheme(theme.name)"
              >
                Apply
              </UButton>
              <UButton
                size="xs"
                variant="ghost"
                color="error"
                @click="removeCustomTheme(theme.name)"
              >
                <TrashIcon class="h-3 w-3" />
              </UButton>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Import/Export -->
    <div class="mb-8">
      <h3 class="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">Import/Export</h3>
      <div class="flex flex-wrap gap-3">
        <UButton
          variant="outline"
          @click="exportCurrentTheme"
          :disabled="!currentTheme"
        >
          <DownloadIcon class="h-4 w-4 mr-2" />
          Export Current Theme
        </UButton>
        
        <UButton
          variant="outline"
          @click="$refs.fileInput?.click()"
        >
          <UploadIcon class="h-4 w-4 mr-2" />
          Import Theme
        </UButton>
        
        <input
          ref="fileInput"
          type="file"
          accept=".json"
          class="hidden"
          @change="handleFileImport"
        />
      </div>
    </div>

    <!-- Theme Preview -->
    <div class="mb-8">
      <h3 class="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">Preview</h3>
      <div class="p-6 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
        <div class="space-y-4">
          <div class="flex items-center justify-between">
            <h4 class="text-lg font-medium">Component Preview</h4>
            <UBadge color="primary">Sample Badge</UBadge>
          </div>
          
          <div class="flex flex-wrap gap-3">
            <UButton color="primary">Primary</UButton>
            <UButton color="success">Success</UButton>
            <UButton color="warning">Warning</UButton>
            <UButton color="error">Error</UButton>
          </div>
          
          <div class="space-y-2">
            <UInput placeholder="Sample input field" />
            <div class="flex items-center space-x-2">
              <USwitch v-model="previewSwitch" />
              <span class="text-sm">Toggle switch</span>
            </div>
          </div>
          
          <UAlert color="primary" title="Sample Alert">
            This is how alerts will look with the current theme.
          </UAlert>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useTheme } from '@/composables/useTheme'
import { UButton, UInput, UColorPicker, UBadge, USwitch, UAlert } from '@/index'
import type { CustomTheme } from '@/composables/useTheme'

const {
  currentMode,
  currentTheme,
  availableThemes,
  customThemes,
  setMode,
  setCustomTheme,
  addCustomTheme,
  removeCustomTheme,
  validateTheme,
  exportTheme,
  importTheme,
  generateThemeVariations
} = useTheme()

const showThemeCreator = ref(false)
const previewSwitch = ref(true)
const fileInput = ref<HTMLInputElement>()

const modes = [
  {
    value: 'light',
    label: 'Light',
    description: 'Always use light mode',
    icon: {
      template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
              d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>`
    }
  },
  {
    value: 'dark',
    label: 'Dark',
    description: 'Always use dark mode',
    icon: {
      template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
              d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
      </svg>`
    }
  },
  {
    value: 'auto',
    label: 'Auto',
    description: 'Follow system preference',
    icon: {
      template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
              d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>`
    }
  }
]

const newTheme = ref<CustomTheme>({
  name: '',
  colors: generateThemeVariations({})
})

const isValidTheme = computed(() => {
  return newTheme.value.name.trim().length > 0 && validateTheme(newTheme.value)
})

function resetThemeCreator() {
  newTheme.value = {
    name: '',
    colors: generateThemeVariations({})
  }
}

function saveCustomTheme() {
  if (!isValidTheme.value) return
  
  addCustomTheme(newTheme.value)
  showThemeCreator.value = false
  resetThemeCreator()
}

function exportCurrentTheme() {
  const themeJson = exportTheme()
  if (!themeJson) return

  const blob = new Blob([themeJson], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `${currentTheme.value?.name || 'theme'}.json`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

function handleFileImport(event: Event) {
  const file = (event.target as HTMLInputElement).files?.[0]
  if (!file) return

  const reader = new FileReader()
  reader.onload = (e) => {
    const content = e.target?.result as string
    const success = importTheme(content)
    
    if (success) {
      console.log('Theme imported successfully')
    } else {
      console.error('Failed to import theme')
    }
  }
  reader.readAsText(file)
  
  // Reset file input
  if (fileInput.value) {
    fileInput.value.value = ''
  }
}

// Icons
const CheckIcon = {
  template: `<svg fill="currentColor" viewBox="0 0 24 24">
    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" />
  </svg>`
}

const TrashIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
          d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
  </svg>`
}

const DownloadIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
          d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
  </svg>`
}

const UploadIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
          d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
  </svg>`
}
</script>

<style scoped>
.theme-settings {
  max-width: 100%;
}

/* Color picker custom styling */
input[type="color"] {
  @apply w-12 h-8 rounded border border-gray-300 dark:border-gray-600;
}
</style>