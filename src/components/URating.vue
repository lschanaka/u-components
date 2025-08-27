<template>
  <div :class="containerClasses">
    <!-- Label -->
    <label v-if="label" :class="labelClasses">
      {{ label }}
      <span v-if="required" class="text-error-500 ml-0.5">*</span>
    </label>

    <!-- Rating Container -->
    <div :class="ratingContainerClasses">
      <div 
        v-for="star in maxRating" 
        :key="star"
        :class="getStarClasses(star)"
        @click="handleClick(star)"
        @mouseenter="handleMouseEnter(star)"
        @mouseleave="handleMouseLeave"
      >
        <component 
          :is="getStarIcon(star)"
          :class="getStarIconClasses(star)"
        />
      </div>

      <!-- Rating Text -->
      <div v-if="showText && ratingText" :class="textClasses">
        {{ ratingText }}
      </div>

      <!-- Rating Value -->
      <div v-if="showValue" :class="valueClasses">
        {{ displayValue }} {{ maxRating !== 5 ? `/ ${maxRating}` : '' }}
      </div>
    </div>

    <!-- Helper Text / Error -->
    <div v-if="helperText || error" :class="helperClasses">
      {{ error || helperText }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { cn } from '@/utils/cn'
import type { Color, Size } from '@/types'

interface Props {
  modelValue?: number
  maxRating?: number
  size?: Size
  color?: Color
  disabled?: boolean
  readonly?: boolean
  required?: boolean
  label?: string
  helperText?: string
  error?: string
  precision?: number
  showText?: boolean
  showValue?: boolean
  clearable?: boolean
  iconFilled?: any
  iconEmpty?: any
  iconHalf?: any
  ratingTexts?: string[]
  dense?: boolean
  hover?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: 0,
  maxRating: 5,
  size: 'md',
  color: 'warning',
  disabled: false,
  readonly: false,
  required: false,
  precision: 1,
  showText: false,
  showValue: false,
  clearable: true,
  ratingTexts: () => ['Poor', 'Fair', 'Good', 'Very Good', 'Excellent'],
  dense: false,
  hover: true
})

const emit = defineEmits<{
  'update:modelValue': [value: number]
  'change': [value: number]
}>()

// State
const hoverValue = ref<number | null>(null)

// Computed
const currentValue = computed(() => hoverValue.value !== null ? hoverValue.value : (props.modelValue || 0))

const displayValue = computed(() => {
  const value = props.modelValue || 0
  return props.precision === 1 ? Math.round(value) : value.toFixed(1)
})

const ratingText = computed(() => {
  if (!props.showText || !props.ratingTexts.length) return ''
  const index = Math.ceil((props.modelValue || 0)) - 1
  return props.ratingTexts[index] || ''
})

// Styles
const containerClasses = computed(() => {
  return cn('flex flex-col', {
    'space-y-1': !props.dense,
    'space-y-0.5': props.dense
  })
})

const labelClasses = computed(() => {
  const sizeClasses = {
    xs: 'text-xs',
    sm: 'text-sm', 
    md: 'text-sm',
    lg: 'text-base',
    xl: 'text-lg'
  }
  
  return cn(
    'font-medium text-gray-700',
    sizeClasses[props.size]
  )
})

const ratingContainerClasses = computed(() => {
  return cn('flex items-center', {
    'space-x-1': !props.dense,
    'space-x-0.5': props.dense
  })
})

const textClasses = computed(() => {
  const sizeClasses = {
    xs: 'text-xs',
    sm: 'text-sm',
    md: 'text-sm', 
    lg: 'text-base',
    xl: 'text-lg'
  }
  
  return cn(
    'ml-2 font-medium text-gray-700',
    sizeClasses[props.size]
  )
})

const valueClasses = computed(() => {
  const sizeClasses = {
    xs: 'text-xs',
    sm: 'text-sm',
    md: 'text-sm',
    lg: 'text-base', 
    xl: 'text-lg'
  }
  
  return cn(
    'ml-2 text-gray-600',
    sizeClasses[props.size]
  )
})

const helperClasses = computed(() => {
  const sizeClasses = {
    xs: 'text-xs',
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-sm',
    xl: 'text-base'
  }
  
  return cn(
    'mt-1',
    sizeClasses[props.size],
    props.error ? 'text-error-500' : 'text-gray-500'
  )
})

function getStarClasses(star: number): string {
  const baseClasses = [
    'transition-all duration-200',
    'focus:outline-none focus:ring-2 focus:ring-offset-1',
    `focus:ring-${props.color}-500`
  ]
  
  const interactiveClasses = {
    'cursor-pointer hover:scale-110': !props.disabled && !props.readonly,
    'cursor-not-allowed opacity-50': props.disabled,
    'cursor-default': props.readonly && !props.disabled
  }
  
  return cn(baseClasses, interactiveClasses)
}

function getStarIconClasses(star: number): string {
  const sizeClasses = {
    xs: 'h-3 w-3',
    sm: 'h-4 w-4', 
    md: 'h-5 w-5',
    lg: 'h-6 w-6',
    xl: 'h-8 w-8'
  }
  
  const value = currentValue.value
  const isFilled = star <= value
  const isHalfFilled = props.precision < 1 && star - 0.5 <= value && star > value
  
  const colorClasses = {
    primary: isFilled ? 'text-primary-500' : 'text-gray-300',
    success: isFilled ? 'text-success-500' : 'text-gray-300',
    warning: isFilled ? 'text-warning-500' : 'text-gray-300',
    error: isFilled ? 'text-error-500' : 'text-gray-300',
    gray: isFilled ? 'text-gray-500' : 'text-gray-300'
  }
  
  return cn(
    sizeClasses[props.size],
    colorClasses[props.color],
    'transition-colors duration-200'
  )
}

function getStarIcon(star: number) {
  const value = currentValue.value
  const isFilled = star <= value
  const isHalfFilled = props.precision < 1 && star - 0.5 <= value && star > value
  
  if (props.iconHalf && isHalfFilled) {
    return props.iconHalf
  }
  
  if (isFilled) {
    return props.iconFilled || StarFilledIcon
  }
  
  return props.iconEmpty || StarEmptyIcon
}

function handleClick(star: number) {
  if (props.disabled || props.readonly) return
  
  let newValue = star
  
  // Handle precision
  if (props.precision < 1) {
    // Allow half-star ratings
    const currentStar = Math.ceil(props.modelValue || 0)
    if (currentStar === star && (props.modelValue || 0) === star) {
      // Clicked on filled star, make it half
      newValue = star - 0.5
    }
  }
  
  // Handle clearable - clicking the same rating clears it
  if (props.clearable && props.modelValue === newValue) {
    newValue = 0
  }
  
  emit('update:modelValue', newValue)
  emit('change', newValue)
}

function handleMouseEnter(star: number) {
  if (props.disabled || props.readonly || !props.hover) return
  hoverValue.value = star
}

function handleMouseLeave() {
  if (props.disabled || props.readonly || !props.hover) return
  hoverValue.value = null
}

// Icons
const StarFilledIcon = {
  template: `
    <svg fill="currentColor" viewBox="0 0 20 20">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  `
}

const StarEmptyIcon = {
  template: `
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
    </svg>
  `
}
</script>