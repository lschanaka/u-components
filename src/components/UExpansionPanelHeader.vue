<template>
  <div :class="headerClasses">
    <!-- Leading content -->
    <div v-if="hasLeading" :class="leadingClasses">
      <slot name="prepend">
        <UAvatar v-if="avatar" :src="avatar" :alt="title" size="sm" />
        <div v-else-if="icon" :class="iconClasses">
          <component :is="icon" class="w-full h-full" />
        </div>
      </slot>
    </div>

    <!-- Main content -->
    <div :class="contentClasses">
      <div v-if="title" :class="titleClasses">
        {{ title }}
      </div>
      <div v-if="subtitle" :class="subtitleClasses">
        {{ subtitle }}
      </div>
      <slot />
    </div>

    <!-- Trailing content -->
    <div v-if="hasTrailing" :class="trailingClasses">
      <slot name="append">
        <div v-if="!hideActions" :class="actionClasses">
          <ChevronDownIcon 
            :class="chevronClasses" 
            class="w-5 h-5 transition-transform duration-300" 
          />
        </div>
      </slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, useSlots } from 'vue'
import { cn } from '@/utils/cn'
import UAvatar from './UAvatar.vue'
import type { Color } from '@/types'

interface Props {
  title?: string
  subtitle?: string
  icon?: any
  avatar?: string
  color?: Color
  disabled?: boolean
  readonly?: boolean
  hideActions?: boolean
  open?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  color: 'primary',
  disabled: false,
  readonly: false,
  hideActions: false,
  open: false
})

const slots = useSlots()

// Computed
const hasLeading = computed(() => 
  props.avatar || props.icon || !!slots.prepend
)

const hasTrailing = computed(() => 
  !props.hideActions || !!slots.append
)

const headerClasses = computed(() => {
  return cn(
    'flex items-center w-full min-h-[48px] px-4 py-3',
    {
      'text-gray-400': props.disabled,
      'cursor-not-allowed': props.disabled
    }
  )
})

const leadingClasses = computed(() => 'flex-shrink-0 mr-4')

const contentClasses = computed(() => 'flex-1 min-w-0')

const trailingClasses = computed(() => 'flex-shrink-0 ml-4 flex items-center')

const titleClasses = computed(() => {
  return cn(
    'font-medium text-gray-900 truncate',
    {
      'text-gray-400': props.disabled
    }
  )
})

const subtitleClasses = computed(() => {
  return cn(
    'text-sm text-gray-500 truncate mt-0.5',
    {
      'text-gray-400': props.disabled
    }
  )
})

const iconClasses = computed(() => {
  const colorClasses = {
    primary: 'text-primary-600',
    secondary: 'text-secondary-600',
    success: 'text-success-600',
    warning: 'text-warning-600',
    error: 'text-error-600',
    info: 'text-info-600'
  }

  return cn(
    'w-6 h-6',
    colorClasses[props.color] || 'text-gray-600',
    {
      'text-gray-400': props.disabled
    }
  )
})

const actionClasses = computed(() => 'flex items-center justify-center')

const chevronClasses = computed(() => {
  return cn(
    'text-gray-400',
    {
      'rotate-180': props.open,
      'text-gray-300': props.disabled
    }
  )
})

// Icons
const ChevronDownIcon = {
  template: `
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
    </svg>
  `
}
</script>