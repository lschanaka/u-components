<template>
  <div :class="containerClasses">
    <div
      v-for="(item, index) in normalizedItems"
      :key="item.value ?? index"
      :class="itemClasses"
    >
      <button
        :class="headerClasses(item, index)"
        :aria-expanded="isOpen(item, index)"
        :aria-controls="`accordion-panel-${item.value ?? index}`"
        :id="`accordion-header-${item.value ?? index}`"
        :disabled="item.disabled"
        @click="toggle(item, index)"
        @keydown.enter.prevent="toggle(item, index)"
        @keydown.space.prevent="toggle(item, index)"
      >
        <div class="flex items-center flex-1 text-left">
          <div v-if="item.icon || $slots[`header-${index}-icon`]" class="flex-shrink-0 mr-3">
            <slot :name="`header-${index}-icon`" :item="item" :index="index" :open="isOpen(item, index)">
              <component v-if="item.icon" :is="item.icon" class="h-5 w-5" />
            </slot>
          </div>
          
          <div class="flex-1">
            <div :class="titleClasses">
              <slot :name="`header-${index}`" :item="item" :index="index" :open="isOpen(item, index)">
                {{ item.title }}
              </slot>
            </div>
            <div v-if="item.subtitle || $slots[`subtitle-${index}`]" :class="subtitleClasses">
              <slot :name="`subtitle-${index}`" :item="item" :index="index" :open="isOpen(item, index)">
                {{ item.subtitle }}
              </slot>
            </div>
          </div>
          
          <div v-if="item.badge || $slots[`badge-${index}`]" class="flex-shrink-0 mr-3">
            <slot :name="`badge-${index}`" :item="item" :index="index" :open="isOpen(item, index)">
              <UBadge v-if="item.badge" size="sm">{{ item.badge }}</UBadge>
            </slot>
          </div>
        </div>
        
        <div :class="iconClasses(item, index)">
          <slot name="expand-icon" :item="item" :index="index" :open="isOpen(item, index)">
            <ChevronDownIcon class="h-5 w-5" />
          </slot>
        </div>
      </button>
      
      <Transition
        enter-active-class="transition-all duration-300 ease-out"
        enter-from-class="opacity-0 max-h-0"
        enter-to-class="opacity-100 max-h-96"
        leave-active-class="transition-all duration-200 ease-in"
        leave-from-class="opacity-100 max-h-96"
        leave-to-class="opacity-0 max-h-0"
      >
        <div
          v-show="isOpen(item, index)"
          :class="contentClasses"
          :id="`accordion-panel-${item.value ?? index}`"
          :aria-labelledby="`accordion-header-${item.value ?? index}`"
          role="region"
        >
          <div :class="bodyClasses">
            <slot :name="`content-${index}`" :item="item" :index="index" :open="isOpen(item, index)">
              <slot :name="item.value ?? `content-${index}`" :item="item" :index="index" :open="isOpen(item, index)">
                <div v-if="item.content" v-html="item.content" />
              </slot>
            </slot>
          </div>
        </div>
      </Transition>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch, useSlots } from 'vue'
import { cn } from '@/utils/cn'
import UBadge from './UBadge.vue'
import type { Color, Size } from '@/types'

interface AccordionItem {
  title: string
  value?: string | number
  content?: string
  subtitle?: string
  icon?: any
  badge?: string | number
  disabled?: boolean
}

interface Props {
  items?: AccordionItem[]
  modelValue?: (string | number)[] | string | number
  multiple?: boolean
  variant?: 'default' | 'outlined' | 'elevated' | 'flush'
  color?: Color
  size?: Size
  readonly?: boolean
  mandatory?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  items: () => [],
  multiple: false,
  variant: 'default',
  color: 'primary',
  size: 'md',
  readonly: false,
  mandatory: false
})

const emit = defineEmits<{
  'update:modelValue': [value: (string | number)[] | string | number]
  'item-toggle': [item: AccordionItem, index: number, isOpen: boolean]
}>()

const slots = useSlots()
const internalValue = ref<Set<string | number>>(new Set())

const normalizedItems = computed(() => {
  return props.items.map((item, index) => ({
    ...item,
    value: item.value ?? index
  }))
})

const openItems = computed(() => {
  if (props.modelValue !== undefined) {
    const values = Array.isArray(props.modelValue) ? props.modelValue : [props.modelValue]
    return new Set(values)
  }
  return internalValue.value
})

const containerClasses = computed(() => {
  const variantClasses = {
    default: 'space-y-2',
    outlined: 'border border-gray-200 rounded-lg overflow-hidden',
    elevated: 'shadow-lg rounded-lg overflow-hidden',
    flush: 'divide-y divide-gray-200'
  }

  return cn('w-full', variantClasses[props.variant])
})

const itemClasses = computed(() => {
  if (props.variant === 'default') {
    return cn('border border-gray-200 rounded-lg overflow-hidden')
  }
  if (props.variant === 'outlined' || props.variant === 'elevated') {
    return cn('border-b border-gray-200 last:border-b-0')
  }
  return ''
})

function headerClasses(item: AccordionItem, index: number): string {
  const baseClasses = [
    'w-full flex items-center justify-between px-4 py-3',
    'text-left focus:outline-none transition-colors duration-200',
    'disabled:opacity-50 disabled:cursor-not-allowed'
  ]

  const sizeClasses = {
    xs: 'px-2 py-1.5 text-xs',
    sm: 'px-3 py-2 text-sm',
    md: 'px-4 py-3 text-sm',
    lg: 'px-5 py-4 text-base',
    xl: 'px-6 py-5 text-lg'
  }

  const variantClasses = {
    default: 'bg-gray-50 hover:bg-gray-100',
    outlined: 'hover:bg-gray-50',
    elevated: 'bg-white hover:bg-gray-50',
    flush: 'hover:bg-gray-50'
  }

  const colorClasses = isOpen(item, index) ? {
    primary: 'bg-primary-50 hover:bg-primary-100',
    success: 'bg-success-50 hover:bg-success-100',
    warning: 'bg-warning-50 hover:bg-warning-100',
    error: 'bg-error-50 hover:bg-error-100',
    gray: 'bg-gray-100 hover:bg-gray-200'
  } : {}

  return cn(
    baseClasses,
    sizeClasses[props.size],
    isOpen(item, index) && colorClasses[props.color] ? colorClasses[props.color] : variantClasses[props.variant]
  )
}

const titleClasses = computed(() => {
  const sizeClasses = {
    xs: 'text-xs font-medium',
    sm: 'text-sm font-medium',
    md: 'text-base font-medium',
    lg: 'text-lg font-semibold',
    xl: 'text-xl font-semibold'
  }

  return cn('text-gray-900', sizeClasses[props.size])
})

const subtitleClasses = computed(() => {
  return cn('text-sm text-gray-600 mt-1')
})

function iconClasses(item: AccordionItem, index: number): string {
  return cn(
    'flex-shrink-0 ml-3 transform transition-transform duration-200',
    isOpen(item, index) ? 'rotate-180' : 'rotate-0',
    item.disabled ? 'opacity-50' : 'text-gray-400'
  )
}

const contentClasses = computed(() => {
  return cn('overflow-hidden')
})

const bodyClasses = computed(() => {
  const sizeClasses = {
    xs: 'px-2 py-1.5',
    sm: 'px-3 py-2',
    md: 'px-4 py-3',
    lg: 'px-5 py-4',
    xl: 'px-6 py-5'
  }

  const variantClasses = {
    default: 'bg-white border-t border-gray-200',
    outlined: 'bg-white border-t border-gray-200',
    elevated: 'bg-gray-50 border-t border-gray-200',
    flush: 'bg-white'
  }

  return cn(sizeClasses[props.size], variantClasses[props.variant])
})

function isOpen(item: AccordionItem, index: number): boolean {
  const value = item.value ?? index
  return openItems.value.has(value)
}

function toggle(item: AccordionItem, index: number) {
  if (item.disabled || props.readonly) return

  const value = item.value ?? index
  const wasOpen = isOpen(item, index)
  const newOpenItems = new Set(openItems.value)

  if (wasOpen) {
    // Check if we can close (mandatory check)
    if (props.mandatory && openItems.value.size === 1) {
      return // Cannot close the last item when mandatory
    }
    newOpenItems.delete(value)
  } else {
    if (props.multiple) {
      newOpenItems.add(value)
    } else {
      newOpenItems.clear()
      newOpenItems.add(value)
    }
  }

  // Update internal state if not controlled
  if (props.modelValue === undefined) {
    internalValue.value = newOpenItems
  }

  // Emit the new value
  const newValue = props.multiple 
    ? Array.from(newOpenItems)
    : newOpenItems.size > 0 ? Array.from(newOpenItems)[0] : undefined

  if (newValue !== undefined) {
    emit('update:modelValue', newValue)
  }
  
  emit('item-toggle', item, index, !wasOpen)
}

// Watch for external modelValue changes
watch(() => props.modelValue, (newValue) => {
  if (newValue !== undefined) {
    const values = Array.isArray(newValue) ? newValue : [newValue]
    internalValue.value = new Set(values.filter(v => v !== undefined))
  }
}, { immediate: true, deep: true })

// ChevronDownIcon component
const ChevronDownIcon = {
  template: `
    <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
    </svg>
  `
}
</script>