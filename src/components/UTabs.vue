<template>
  <div :class="containerClasses">
    <!-- Tab Navigation -->
    <div :class="tabListClasses" role="tablist" :aria-orientation="orientation">
      <button
        v-for="(tab, index) in normalizedTabs"
        :key="tab.value || index"
        :class="getTabClasses(tab, index)"
        :aria-selected="isActiveTab(tab, index)"
        :aria-controls="`tabpanel-${tab.value || index}`"
        :id="`tab-${tab.value || index}`"
        role="tab"
        :tabindex="isActiveTab(tab, index) ? 0 : -1"
        :disabled="tab.disabled"
        @click="selectTab(tab, index)"
        @keydown="handleKeydown($event, index)"
      >
        <div v-if="tab.icon || $slots[`tab-${index}-icon`]" class="flex-shrink-0 mr-2">
          <slot :name="`tab-${index}-icon`" :tab="tab" :index="index" :active="isActiveTab(tab, index)">
            <component v-if="tab.icon" :is="tab.icon" class="h-4 w-4" />
          </slot>
        </div>
        
        <span class="flex-1 text-left">
          <slot :name="`tab-${index}-label`" :tab="tab" :index="index" :active="isActiveTab(tab, index)">
            {{ tab.label }}
          </slot>
        </span>
        
        <div v-if="tab.badge || $slots[`tab-${index}-badge`]" class="flex-shrink-0 ml-2">
          <slot :name="`tab-${index}-badge`" :tab="tab" :index="index" :active="isActiveTab(tab, index)">
            <UBadge v-if="tab.badge" size="xs" :color="isActiveTab(tab, index) ? 'white' : 'gray'">
              {{ tab.badge }}
            </UBadge>
          </slot>
        </div>
        
        <button
          v-if="tab.closable && !tab.disabled"
          :class="closeButtonClasses"
          @click.stop="closeTab(tab, index)"
          :aria-label="`Close ${tab.label} tab`"
        >
          <CloseIcon class="h-3 w-3" />
        </button>
      </button>
      
      <!-- Add Tab Button -->
      <button
        v-if="addable"
        :class="addTabClasses"
        @click="addTab"
        aria-label="Add new tab"
      >
        <PlusIcon class="h-4 w-4" />
      </button>
    </div>
    
    <!-- Tab Panels -->
    <div :class="panelContainerClasses">
      <div
        v-for="(tab, index) in normalizedTabs"
        :key="tab.value || index"
        v-show="isActiveTab(tab, index)"
        :class="panelClasses"
        :id="`tabpanel-${tab.value || index}`"
        :aria-labelledby="`tab-${tab.value || index}`"
        role="tabpanel"
        :tabindex="lazy && !loadedTabs.has(tab.value || index) ? -1 : 0"
      >
        <template v-if="!lazy || loadedTabs.has(tab.value || index)">
          <slot :name="`panel-${index}`" :tab="tab" :index="index" :active="isActiveTab(tab, index)">
            <slot :name="tab.value || `panel-${index}`" :tab="tab" :index="index" :active="isActiveTab(tab, index)">
              <div v-if="tab.content" v-html="tab.content" />
            </slot>
          </slot>
        </template>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch, nextTick, useSlots } from 'vue'
import { cn } from '@/utils/cn'
import UBadge from './UBadge.vue'
import type { Color, Size } from '@/types'

interface Tab {
  label: string
  value?: string | number
  content?: string
  icon?: any
  badge?: string | number
  disabled?: boolean
  closable?: boolean
}

interface Props {
  tabs?: Tab[]
  modelValue?: string | number
  variant?: 'default' | 'pills' | 'underline' | 'vertical'
  color?: Color
  size?: Size
  grow?: boolean
  centered?: boolean
  lazy?: boolean
  addable?: boolean
  closable?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  tabs: () => [],
  variant: 'default',
  color: 'primary',
  size: 'md',
  grow: false,
  centered: false,
  lazy: false,
  addable: false,
  closable: false
})

const emit = defineEmits<{
  'update:modelValue': [value: string | number]
  'tab-change': [tab: Tab, index: number]
  'tab-add': []
  'tab-close': [tab: Tab, index: number]
}>()

const slots = useSlots()
const loadedTabs = ref(new Set<string | number>())

const normalizedTabs = computed(() => {
  return props.tabs.map((tab, index) => ({
    ...tab,
    value: tab.value ?? index,
    closable: tab.closable ?? props.closable
  }))
})

const activeTabValue = computed(() => {
  if (props.modelValue !== undefined) return props.modelValue
  return normalizedTabs.value[0]?.value ?? 0
})

const orientation = computed(() => {
  return props.variant === 'vertical' ? 'vertical' : 'horizontal'
})

const containerClasses = computed(() => {
  return cn('w-full', {
    'flex': props.variant === 'vertical',
    'space-x-6': props.variant === 'vertical'
  })
})

const tabListClasses = computed(() => {
  const baseClasses = [
    'flex border-b border-gray-200'
  ]

  const variantClasses = {
    default: 'bg-gray-50',
    pills: 'p-1 bg-gray-100 rounded-lg',
    underline: 'border-b border-gray-200',
    vertical: 'flex-col border-b-0 border-r border-gray-200 min-w-[200px]'
  }

  const layoutClasses = {
    'justify-center': props.centered && props.variant !== 'vertical',
    'flex-col': props.variant === 'vertical'
  }

  return cn(baseClasses, variantClasses[props.variant], layoutClasses)
})

const panelContainerClasses = computed(() => {
  return cn('flex-1', {
    'mt-4': props.variant !== 'vertical',
    'ml-0': props.variant === 'vertical'
  })
})

const panelClasses = computed(() => {
  return cn('focus:outline-none')
})

const closeButtonClasses = computed(() => {
  return cn(
    'ml-2 rounded-full p-0.5 hover:bg-black/10 focus:bg-black/10',
    'transition-colors duration-200'
  )
})

const addTabClasses = computed(() => {
  return cn(
    'flex items-center justify-center px-3 py-2 text-gray-500',
    'hover:text-gray-700 hover:bg-gray-100 rounded-md',
    'transition-colors duration-200'
  )
})

function isActiveTab(tab: Tab, index: number): boolean {
  return (tab.value ?? index) === activeTabValue.value
}

function getTabClasses(tab: Tab, index: number): string {
  const active = isActiveTab(tab, index)
  const baseClasses = [
    'relative flex items-center px-4 py-2 font-medium text-sm',
    'focus:outline-none transition-all duration-200',
    'disabled:opacity-50 disabled:cursor-not-allowed'
  ]

  const sizeClasses = {
    xs: 'px-2 py-1 text-xs',
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base',
    xl: 'px-8 py-4 text-lg'
  }

  const variantClasses = {
    default: {
      active: `bg-white border-b-2 border-${props.color}-500 text-${props.color}-600`,
      inactive: 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'
    },
    pills: {
      active: `bg-white shadow-sm text-${props.color}-600`,
      inactive: 'text-gray-500 hover:text-gray-700 hover:bg-white/50'
    },
    underline: {
      active: `border-b-2 border-${props.color}-500 text-${props.color}-600`,
      inactive: 'text-gray-500 hover:text-gray-700 border-b-2 border-transparent'
    },
    vertical: {
      active: `bg-${props.color}-50 border-r-2 border-${props.color}-500 text-${props.color}-600`,
      inactive: 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
    }
  }

  const growClasses = {
    'flex-1': props.grow && props.variant !== 'vertical'
  }

  return cn(
    baseClasses,
    sizeClasses[props.size],
    active ? variantClasses[props.variant].active : variantClasses[props.variant].inactive,
    growClasses
  )
}

function selectTab(tab: Tab, index: number) {
  if (tab.disabled) return
  
  const value = tab.value ?? index
  
  if (props.lazy) {
    loadedTabs.value.add(value)
  }
  
  emit('update:modelValue', value)
  emit('tab-change', tab, index)
}

function addTab() {
  emit('tab-add')
}

function closeTab(tab: Tab, index: number) {
  if (tab.disabled) return
  
  emit('tab-close', tab, index)
}

function handleKeydown(event: KeyboardEvent, currentIndex: number) {
  const enabledTabs = normalizedTabs.value.filter(tab => !tab.disabled)
  const currentTabIndex = enabledTabs.findIndex(tab => 
    (tab.value ?? normalizedTabs.value.indexOf(tab)) === activeTabValue.value
  )

  let nextIndex = currentTabIndex

  if (props.variant === 'vertical') {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      nextIndex = currentTabIndex < enabledTabs.length - 1 ? currentTabIndex + 1 : 0
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      nextIndex = currentTabIndex > 0 ? currentTabIndex - 1 : enabledTabs.length - 1
    }
  } else {
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      nextIndex = currentTabIndex < enabledTabs.length - 1 ? currentTabIndex + 1 : 0
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      nextIndex = currentTabIndex > 0 ? currentTabIndex - 1 : enabledTabs.length - 1
    }
  }

  if (nextIndex !== currentTabIndex) {
    const nextTab = enabledTabs[nextIndex]
    const originalIndex = normalizedTabs.value.indexOf(nextTab)
    selectTab(nextTab, originalIndex)
    
    nextTick(() => {
      const tabElement = document.getElementById(`tab-${nextTab.value ?? originalIndex}`)
      tabElement?.focus()
    })
  }
}

// Initialize lazy loading
watch(() => activeTabValue.value, (newValue) => {
  if (props.lazy && newValue !== undefined) {
    loadedTabs.value.add(newValue)
  }
}, { immediate: true })

// Icons
const CloseIcon = {
  template: `
    <svg class="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
    </svg>
  `
}

const PlusIcon = {
  template: `
    <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
    </svg>
  `
}
</script>