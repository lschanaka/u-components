<template>
  <component
    :is="tag"
    :class="chipClasses"
    v-bind="$attrs"
    @click="handleClick"
  >
    <slot name="prepend" />
    
    <UAvatar
      v-if="avatar"
      :src="avatar"
      :text="avatarText"
      :size="avatarSize"
      class="!m-0"
    />
    
    <span v-if="$slots.default || label" :class="labelClasses">
      <slot>{{ label }}</slot>
    </span>
    
    <slot name="append" />
    
    <button
      v-if="closable"
      type="button"
      :class="closeButtonClasses"
      @click.stop="handleClose"
    >
      <span class="sr-only">Remove</span>
      <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
      </svg>
    </button>
  </component>
</template>

<script setup lang="ts">
import { computed, useSlots } from 'vue'
import { cn } from '@/utils/cn'
import UAvatar from './UAvatar.vue'
import type { Size, Color, Variant } from '@/types'

interface Props {
  label?: string
  size?: Size
  color?: Color
  variant?: 'filled' | 'outline' | 'text' | 'tonal'
  closable?: boolean
  clickable?: boolean
  selected?: boolean
  disabled?: boolean
  avatar?: string
  avatarText?: string
  pill?: boolean
  tag?: string
}

const props = withDefaults(defineProps<Props>(), {
  size: 'md',
  color: 'gray',
  variant: 'filled',
  closable: false,
  clickable: false,
  selected: false,
  disabled: false,
  pill: false,
  tag: 'span'
})

const emit = defineEmits<{
  click: [event: MouseEvent]
  close: []
}>()

const slots = useSlots()

const avatarSize = computed(() => {
  const sizeMap = {
    xs: 'xs',
    sm: 'xs',
    md: 'sm',
    lg: 'sm',
    xl: 'md'
  } as const
  return sizeMap[props.size]
})

const chipClasses = computed(() => {
  const baseClasses = [
    'inline-flex items-center gap-1.5 font-medium transition-colors duration-200',
    'focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2'
  ]
  
  // Size classes
  const sizeClasses = {
    xs: 'px-2 py-0.5 text-xs rounded',
    sm: 'px-2.5 py-0.5 text-xs rounded',
    md: 'px-3 py-1 text-sm rounded-md',
    lg: 'px-3 py-1 text-sm rounded-md',
    xl: 'px-4 py-1.5 text-base rounded-lg'
  }
  
  // Color and variant classes
  const colorVariantClasses = {
    filled: {
      primary: 'bg-primary-100 text-primary-800 hover:bg-primary-200',
      success: 'bg-success-100 text-success-800 hover:bg-success-200',
      warning: 'bg-warning-100 text-warning-800 hover:bg-warning-200',
      error: 'bg-error-100 text-error-800 hover:bg-error-200',
      gray: 'bg-gray-100 text-gray-800 hover:bg-gray-200'
    },
    outline: {
      primary: 'border border-primary-300 text-primary-700 hover:bg-primary-50',
      success: 'border border-success-300 text-success-700 hover:bg-success-50',
      warning: 'border border-warning-300 text-warning-700 hover:bg-warning-50',
      error: 'border border-error-300 text-error-700 hover:bg-error-50',
      gray: 'border border-gray-300 text-gray-700 hover:bg-gray-50'
    },
    text: {
      primary: 'text-primary-700 hover:bg-primary-50',
      success: 'text-success-700 hover:bg-success-50',
      warning: 'text-warning-700 hover:bg-warning-50',
      error: 'text-error-700 hover:bg-error-50',
      gray: 'text-gray-700 hover:bg-gray-50'
    },
    tonal: {
      primary: 'bg-primary-50 text-primary-700 hover:bg-primary-100',
      success: 'bg-success-50 text-success-700 hover:bg-success-100',
      warning: 'bg-warning-50 text-warning-700 hover:bg-warning-100',
      error: 'bg-error-50 text-error-700 hover:bg-error-100',
      gray: 'bg-gray-50 text-gray-700 hover:bg-gray-100'
    }
  }
  
  const focusClasses = {
    primary: 'focus-visible:ring-primary-500',
    success: 'focus-visible:ring-success-500',
    warning: 'focus-visible:ring-warning-500',
    error: 'focus-visible:ring-error-500',
    gray: 'focus-visible:ring-gray-500'
  }
  
  const conditionalClasses = {
    'cursor-pointer': props.clickable && !props.disabled,
    'cursor-default': !props.clickable || props.disabled,
    'opacity-50': props.disabled,
    'ring-2': props.selected,
    'rounded-full': props.pill,
    [`ring-${props.color}-500`]: props.selected
  }
  
  return cn(
    baseClasses,
    sizeClasses[props.size] || sizeClasses.md,
    colorVariantClasses[props.variant]?.[props.color] || colorVariantClasses.filled.gray,
    focusClasses[props.color] || focusClasses.gray,
    conditionalClasses
  )
})

const labelClasses = computed(() => {
  return cn('truncate', {
    'max-w-xs': props.size === 'xs' || props.size === 'sm',
    'max-w-sm': props.size === 'md',
    'max-w-md': props.size === 'lg' || props.size === 'xl'
  })
})

const closeButtonClasses = computed(() => {
  return cn(
    'rounded-full p-0.5 hover:bg-black/10 focus:outline-none transition-colors duration-150',
    {
      'ml-1': !slots.append,
      'h-4 w-4': props.size === 'xs' || props.size === 'sm',
      'h-5 w-5': props.size === 'md' || props.size === 'lg' || props.size === 'xl'
    }
  )
})

function handleClick(event: MouseEvent) {
  if (!props.disabled && props.clickable) {
    emit('click', event)
  }
}

function handleClose() {
  if (!props.disabled) {
    emit('close')
  }
}
</script>