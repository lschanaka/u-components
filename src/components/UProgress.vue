<template>
  <div>
    <!-- Linear Progress -->
    <div v-if="variant === 'linear'" :class="containerClasses">
      <div v-if="showLabel" class="flex items-center justify-between mb-2">
        <span :class="labelClasses">
          <slot name="label">{{ label }}</slot>
        </span>
        <span v-if="showValue" :class="valueClasses">
          {{ displayValue }}
        </span>
      </div>
      
      <div :class="trackClasses">
        <div
          :class="barClasses"
          :style="barStyles"
        />
        
        <!-- Indeterminate animation -->
        <div
          v-if="indeterminate"
          :class="indeterminateClasses"
        />
      </div>
    </div>
    
    <!-- Circular Progress -->
    <div v-else-if="variant === 'circular'" :class="circularContainerClasses">
      <svg
        :width="circularSize"
        :height="circularSize"
        :class="circularClasses"
        viewBox="0 0 100 100"
      >
        <!-- Background circle -->
        <circle
          cx="50"
          cy="50"
          :r="circularRadius"
          fill="none"
          :stroke="trackColor"
          :stroke-width="strokeWidth"
        />
        
        <!-- Progress circle -->
        <circle
          v-if="!indeterminate"
          cx="50"
          cy="50"
          :r="circularRadius"
          fill="none"
          :stroke="progressColor"
          :stroke-width="strokeWidth"
          stroke-linecap="round"
          :stroke-dasharray="circumference"
          :stroke-dashoffset="circularOffset"
          :class="progressCircleClasses"
        />
        
        <!-- Indeterminate circle -->
        <circle
          v-else
          cx="50"
          cy="50"
          :r="circularRadius"
          fill="none"
          :stroke="progressColor"
          :stroke-width="strokeWidth"
          stroke-linecap="round"
          :stroke-dasharray="circumference * 0.8"
          :class="indeterminateCircleClasses"
        />
      </svg>
      
      <!-- Center content -->
      <div v-if="$slots.default || showValue" :class="circularContentClasses">
        <slot>
          <span v-if="showValue" :class="circularValueClasses">
            {{ displayValue }}
          </span>
        </slot>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { cn } from '@/utils/cn'
import type { Color, Size } from '@/types'

interface Props {
  value?: number
  max?: number
  variant?: 'linear' | 'circular'
  color?: Color
  size?: Size
  thickness?: 'thin' | 'medium' | 'thick'
  indeterminate?: boolean
  label?: string
  showLabel?: boolean
  showValue?: boolean
  valueFormat?: (value: number, max: number) => string
}

const props = withDefaults(defineProps<Props>(), {
  value: 0,
  max: 100,
  variant: 'linear',
  color: 'primary',
  size: 'md',
  thickness: 'medium',
  indeterminate: false,
  showLabel: false,
  showValue: false,
  valueFormat: (value, max) => `${Math.round((value / max) * 100)}%`
})

const percentage = computed(() => {
  if (props.indeterminate) return 0
  return Math.min(Math.max((props.value / props.max) * 100, 0), 100)
})

const displayValue = computed(() => {
  return props.valueFormat(props.value, props.max)
})

// Linear Progress Styles
const containerClasses = computed(() => {
  return cn('w-full')
})

const trackClasses = computed(() => {
  const baseClasses = 'relative overflow-hidden rounded-full bg-gray-200'
  
  const sizeClasses = {
    xs: 'h-1',
    sm: 'h-2',
    md: 'h-3',
    lg: 'h-4',
    xl: 'h-6'
  }
  
  return cn(baseClasses, sizeClasses[props.size])
})

const barClasses = computed(() => {
  const baseClasses = 'h-full transition-all duration-300 ease-out'
  
  const colorClasses = {
    primary: 'bg-primary-600',
    success: 'bg-success-600',
    warning: 'bg-warning-600',
    error: 'bg-error-600',
    gray: 'bg-gray-600'
  }
  
  return cn(baseClasses, colorClasses[props.color], {
    'rounded-full': percentage.value < 100,
    'opacity-0': props.indeterminate
  })
})

const barStyles = computed(() => ({
  width: `${percentage.value}%`
}))

const indeterminateClasses = computed(() => {
  const baseClasses = 'absolute inset-0 rounded-full animate-pulse'
  
  const colorClasses = {
    primary: 'bg-gradient-to-r from-transparent via-primary-600 to-transparent',
    success: 'bg-gradient-to-r from-transparent via-success-600 to-transparent',
    warning: 'bg-gradient-to-r from-transparent via-warning-600 to-transparent',
    error: 'bg-gradient-to-r from-transparent via-error-600 to-transparent',
    gray: 'bg-gradient-to-r from-transparent via-gray-600 to-transparent'
  }
  
  return cn(baseClasses, colorClasses[props.color])
})

// Circular Progress Styles
const circularSize = computed(() => {
  const sizes = {
    xs: 32,
    sm: 40,
    md: 48,
    lg: 64,
    xl: 80
  }
  return sizes[props.size]
})

const strokeWidth = computed(() => {
  const thickness = {
    thin: 2,
    medium: 4,
    thick: 6
  }
  return thickness[props.thickness]
})

const circularRadius = computed(() => {
  return (100 - strokeWidth.value) / 2
})

const circumference = computed(() => {
  return 2 * Math.PI * circularRadius.value
})

const circularOffset = computed(() => {
  return circumference.value - (percentage.value / 100) * circumference.value
})

const trackColor = computed(() => '#e5e7eb') // gray-200

const progressColor = computed(() => {
  const colors = {
    primary: '#2563eb',
    success: '#16a34a',
    warning: '#d97706',
    error: '#dc2626',
    gray: '#4b5563'
  }
  return colors[props.color]
})

const circularContainerClasses = computed(() => {
  return cn('relative inline-flex items-center justify-center')
})

const circularClasses = computed(() => {
  return cn('transform -rotate-90')
})

const progressCircleClasses = computed(() => {
  return cn('transition-all duration-300 ease-out')
})

const indeterminateCircleClasses = computed(() => {
  return cn('animate-spin origin-center')
})

const circularContentClasses = computed(() => {
  return cn('absolute inset-0 flex items-center justify-center')
})

const circularValueClasses = computed(() => {
  const sizeClasses = {
    xs: 'text-xs',
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base',
    xl: 'text-lg'
  }
  
  return cn('font-semibold text-gray-700', sizeClasses[props.size])
})

const labelClasses = computed(() => {
  return cn('text-sm font-medium text-gray-700')
})

const valueClasses = computed(() => {
  return cn('text-sm font-medium text-gray-900')
})
</script>