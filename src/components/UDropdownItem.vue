<template>
  <component 
    :is="tag"
    :class="itemClasses"
    :disabled="disabled"
    role="menuitem"
    :tabindex="disabled ? -1 : 0"
    @click="handleClick"
    @keydown.enter.prevent="handleClick"
    @keydown.space.prevent="handleClick"
  >
    <div v-if="$slots.icon || icon" class="flex-shrink-0 mr-3">
      <slot name="icon">
        <component v-if="icon" :is="icon" class="h-4 w-4" />
      </slot>
    </div>
    
    <div class="flex-1 min-w-0">
      <div :class="labelClasses">
        <slot>{{ label }}</slot>
      </div>
      <div v-if="description || $slots.description" :class="descriptionClasses">
        <slot name="description">{{ description }}</slot>
      </div>
    </div>
    
    <div v-if="$slots.append || shortcut" class="flex-shrink-0 ml-3">
      <slot name="append">
        <span v-if="shortcut" :class="shortcutClasses">{{ shortcut }}</span>
      </slot>
    </div>
  </component>
</template>

<script setup lang="ts">
import { computed, useSlots } from 'vue'
import { cn } from '@/utils/cn'
import type { Color, Size } from '@/types'

interface Props {
  label?: string
  description?: string
  icon?: any
  shortcut?: string
  tag?: string
  href?: string
  to?: string | object
  disabled?: boolean
  active?: boolean
  color?: Color
  size?: Size
  divider?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  tag: 'button',
  disabled: false,
  active: false,
  color: 'gray',
  size: 'md',
  divider: false
})

const emit = defineEmits<{
  click: [event: Event]
}>()

const slots = useSlots()

const itemClasses = computed(() => {
  if (props.divider) {
    return cn('border-t border-gray-200 my-1')
  }

  const baseClasses = [
    'w-full flex items-center px-3 py-2 text-left',
    'hover:bg-gray-50 focus:bg-gray-50 focus:outline-none',
    'transition-colors duration-200',
    'group'
  ]

  const sizeClasses = {
    xs: 'text-xs py-1',
    sm: 'text-sm py-1.5',
    md: 'text-sm py-2',
    lg: 'text-base py-2.5',
    xl: 'text-lg py-3'
  }

  const colorClasses = {
    primary: 'text-primary-700 hover:bg-primary-50 focus:bg-primary-50',
    success: 'text-success-700 hover:bg-success-50 focus:bg-success-50',
    warning: 'text-warning-700 hover:bg-warning-50 focus:bg-warning-50',
    error: 'text-error-700 hover:bg-error-50 focus:bg-error-50',
    gray: 'text-gray-700'
  }

  const stateClasses = {
    'opacity-50 cursor-not-allowed hover:bg-transparent': props.disabled,
    'bg-gray-100 text-gray-900': props.active && !props.disabled,
    'cursor-pointer': !props.disabled && props.tag === 'button'
  }

  return cn(
    baseClasses,
    sizeClasses[props.size],
    !props.active && !props.disabled && colorClasses[props.color],
    stateClasses
  )
})

const labelClasses = computed(() => {
  return cn('font-medium')
})

const descriptionClasses = computed(() => {
  return cn('text-xs text-gray-500 mt-0.5')
})

const shortcutClasses = computed(() => {
  return cn(
    'text-xs text-gray-400 px-1.5 py-0.5 bg-gray-100 rounded',
    'font-mono tracking-wider'
  )
})

function handleClick(event: Event) {
  if (props.disabled || props.divider) return
  
  emit('click', event)
}
</script>