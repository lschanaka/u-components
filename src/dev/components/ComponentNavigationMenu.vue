<template>
  <div class="bg-white border border-gray-200 rounded-lg p-4">
    <h3 class="text-lg font-semibold text-gray-900 mb-4">Component Documentation</h3>
    <div class="space-y-2">
      <template v-for="component in components" :key="component.name">
        <div class="border border-gray-200 rounded-lg p-3 hover:border-primary-300 transition-colors">
          <div class="flex items-start justify-between mb-2">
            <div class="flex items-center">
              <component :is="component.icon" class="h-5 w-5 text-gray-400 mr-3" />
              <div>
                <h4 class="text-sm font-medium text-gray-900">{{ component.name }}</h4>
                <p class="text-xs text-gray-500">{{ component.description }}</p>
              </div>
            </div>
          </div>
          
          <!-- Quick Links Section -->
          <div class="flex flex-wrap gap-1 mt-3">
            <router-link 
              :to="`${component.route}#usage`" 
              class="text-xs px-2 py-1 bg-gray-50 hover:bg-gray-100 text-gray-600 rounded transition-colors"
            >
              Usage
            </router-link>
            <router-link 
              :to="`${component.route}#variants`" 
              class="text-xs px-2 py-1 bg-gray-50 hover:bg-gray-100 text-gray-600 rounded transition-colors"
            >
              Variants
            </router-link>
            <router-link 
              :to="`${component.route}#sizes`" 
              class="text-xs px-2 py-1 bg-gray-50 hover:bg-gray-100 text-gray-600 rounded transition-colors"
            >
              Sizes
            </router-link>
            <router-link 
              :to="`${component.route}#validation`" 
              class="text-xs px-2 py-1 bg-gray-50 hover:bg-gray-100 text-gray-600 rounded transition-colors"
            >
              Validation
            </router-link>
            <router-link 
              :to="`${component.route}#api`" 
              class="text-xs px-2 py-1 bg-primary-50 hover:bg-primary-100 text-primary-600 rounded transition-colors"
            >
              API
            </router-link>
          </div>
        </div>
      </template>
    </div>
    
    <div class="mt-6 pt-4 border-t border-gray-200">
      <div class="flex items-center justify-between text-sm">
        <span class="text-gray-500">{{ components.length }} Components</span>
        <div class="flex items-center space-x-4">
          <div class="flex items-center">
            <div class="w-2 h-2 bg-gray-100 rounded-full mr-2"></div>
            <span class="text-xs text-gray-500">Examples Only</span>
          </div>
          <div class="flex items-center">
            <div class="w-2 h-2 bg-primary-100 rounded-full mr-2"></div>
            <span class="text-xs text-gray-500">Full Documentation</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface ComponentItem {
  name: string
  description: string
  route: string
  icon: string
}

const components: ComponentItem[] = [
  {
    name: 'UInput',
    description: 'Text input with validation and variants',
    route: '/components/input',
    icon: 'InputIcon'
  },
  {
    name: 'UAutocomplete',
    description: 'Intelligent autocomplete with search',
    route: '/components/autocomplete',
    icon: 'AutocompleteIcon'
  },
  {
    name: 'UButton',
    description: 'Interactive button component',
    route: '/components/button',
    icon: 'ButtonIcon'
  },
  {
    name: 'USelect',
    description: 'Dropdown selection with search',
    route: '/components/select',
    icon: 'SelectIcon'
  },
  {
    name: 'UCard',
    description: 'Container with sections',
    route: '/components/card',
    icon: 'CardIcon'
  },
  {
    name: 'UModal',
    description: 'Modal dialog overlay',
    route: '/components/modal',
    icon: 'ModalIcon'
  },
  {
    name: 'UCheckbox',
    description: 'Checkbox input control',
    route: '/components/checkbox',
    icon: 'CheckboxIcon'
  },
  {
    name: 'URadio',
    description: 'Radio button selection',
    route: '/components/radio',
    icon: 'RadioIcon'
  },
  {
    name: 'UToggle',
    description: 'Toggle switch control',
    route: '/components/toggle',
    icon: 'ToggleIcon'
  },
  {
    name: 'UBadge',
    description: 'Status and label badges',
    route: '/components/badge',
    icon: 'BadgeIcon'
  },
  {
    name: 'UTextarea',
    description: 'Multi-line text input with auto-resize',
    route: '/components/textarea',
    icon: 'TextareaIcon'
  }
]

// Icon components
const InputIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>`
}

const AutocompleteIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>`
}

const ButtonIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122"/></svg>`
}

const CardIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/></svg>`
}

const ModalIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>`
}

const SelectIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 9l4-4 4 4m0 6l-4 4-4-4"/></svg>`
}

const CheckboxIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`
}

const RadioIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3" fill="currentColor"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 21a9 9 0 100-18 9 9 0 000 18z"/></svg>`
}

const ToggleIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><rect x="4" y="8" width="16" height="8" rx="4" stroke-width="2"/><circle cx="8" cy="12" r="2" fill="currentColor"/></svg>`
}

const BadgeIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"/></svg>`
}

const TextareaIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 10h16M4 14h16M4 18h16"/></svg>`
}
</script>