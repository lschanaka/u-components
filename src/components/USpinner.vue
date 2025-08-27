<template>
  <div :class="containerClasses" v-bind="$attrs">
    <!-- Spinner Variant -->
    <svg
      v-if="variant === 'spinner'"
      :class="spinnerClasses"
      :width="sizeValue"
      :height="sizeValue"
      viewBox="0 0 24 24"
    >
      <circle
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        stroke-width="2"
        fill="none"
        class="opacity-25"
      />
      <path
        fill="currentColor"
        d="M4 12a8 8 0 018-8v8z"
        class="opacity-75"
      />
    </svg>
    
    <!-- Dots Variant -->
    <div v-else-if="variant === 'dots'" :class="dotsContainerClasses">
      <div
        v-for="i in 3"
        :key="i"
        :class="dotClasses"
        :style="{ animationDelay: `${(i - 1) * 0.1}s` }"
      />
    </div>
    
    <!-- Pulse Variant -->
    <div v-else-if="variant === 'pulse'" :class="pulseClasses" :style="pulseStyles" />
    
    <!-- Bars Variant -->
    <div v-else-if="variant === 'bars'" :class="barsContainerClasses">
      <div
        v-for="i in 3"
        :key="i"
        :class="barClasses"
        :style="{ animationDelay: `${(i - 1) * 0.15}s` }"
      />
    </div>
    
    <!-- Ring Variant -->
    <div v-else-if="variant === 'ring'" :class="ringClasses" />
    
    <span v-if="$slots.default || label" :class="labelClasses">
      <slot>{{ label }}</slot>
    </span>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { cn } from '@/utils/cn'
import type { Color, Size } from '@/types'

interface Props {
  variant?: 'spinner' | 'dots' | 'pulse' | 'bars' | 'ring'
  size?: Size | number
  color?: Color
  label?: string
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'spinner',
  size: 'md',
  color: 'primary'
})

const sizeValue = computed(() => {
  if (typeof props.size === 'number') {
    return props.size
  }
  
  const sizes = {
    xs: 16,
    sm: 20,
    md: 24,
    lg: 32,
    xl: 40
  }
  return sizes[props.size]
})

const containerClasses = computed(() => {
  return cn('inline-flex items-center gap-3')
})

const colorClasses = computed(() => {
  const colors = {
    primary: 'text-primary-600',
    success: 'text-success-600',
    warning: 'text-warning-600',
    error: 'text-error-600',
    gray: 'text-gray-600'
  }
  return colors[props.color]
})

// Spinner variant
const spinnerClasses = computed(() => {
  return cn('animate-spin', colorClasses.value)
})

// Dots variant
const dotsContainerClasses = computed(() => {
  return cn('flex space-x-1')
})

const dotClasses = computed(() => {
  const baseClasses = 'rounded-full animate-bounce'
  const sizeClass = `w-${Math.max(1, Math.floor(sizeValue.value / 8))} h-${Math.max(1, Math.floor(sizeValue.value / 8))}`
  
  const colorClasses = {
    primary: 'bg-primary-600',
    success: 'bg-success-600',
    warning: 'bg-warning-600',
    error: 'bg-error-600',
    gray: 'bg-gray-600'
  }
  
  return cn(baseClasses, colorClasses[props.color], {
    'w-1 h-1': sizeValue.value <= 16,
    'w-2 h-2': sizeValue.value > 16 && sizeValue.value <= 24,
    'w-3 h-3': sizeValue.value > 24 && sizeValue.value <= 32,
    'w-4 h-4': sizeValue.value > 32
  })
})

// Pulse variant
const pulseClasses = computed(() => {
  const baseClasses = 'rounded-full animate-pulse'
  
  const colorClasses = {
    primary: 'bg-primary-600',
    success: 'bg-success-600',
    warning: 'bg-warning-600',
    error: 'bg-error-600',
    gray: 'bg-gray-600'
  }
  
  return cn(baseClasses, colorClasses[props.color])
})

const pulseStyles = computed(() => ({
  width: `${sizeValue.value}px`,
  height: `${sizeValue.value}px`
}))

// Bars variant
const barsContainerClasses = computed(() => {
  return cn('flex items-end space-x-1')
})

const barClasses = computed(() => {
  const baseClasses = 'animate-pulse'
  
  const colorClasses = {
    primary: 'bg-primary-600',
    success: 'bg-success-600',
    warning: 'bg-warning-600',
    error: 'bg-error-600',
    gray: 'bg-gray-600'
  }
  
  return cn(baseClasses, colorClasses[props.color], {
    'w-1': sizeValue.value <= 20,
    'w-2': sizeValue.value > 20,
    'h-3': sizeValue.value <= 16,
    'h-4': sizeValue.value > 16 && sizeValue.value <= 24,
    'h-6': sizeValue.value > 24 && sizeValue.value <= 32,
    'h-8': sizeValue.value > 32
  })
})

// Ring variant
const ringClasses = computed(() => {
  const baseClasses = 'animate-spin rounded-full border-2 border-gray-200'
  
  const colorClasses = {
    primary: 'border-t-primary-600',
    success: 'border-t-success-600',
    warning: 'border-t-warning-600',
    error: 'border-t-error-600',
    gray: 'border-t-gray-600'
  }
  
  return cn(baseClasses, colorClasses[props.color], {
    'w-4 h-4': sizeValue.value <= 16,
    'w-5 h-5': sizeValue.value > 16 && sizeValue.value <= 20,
    'w-6 h-6': sizeValue.value > 20 && sizeValue.value <= 24,
    'w-8 h-8': sizeValue.value > 24 && sizeValue.value <= 32,
    'w-10 h-10': sizeValue.value > 32
  })
})

const labelClasses = computed(() => {
  return cn('text-sm font-medium', colorClasses.value)
})
</script>