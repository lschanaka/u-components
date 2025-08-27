<template>
  <div class="relative flex items-center">
    <button
      type="button"
      :class="switchClasses"
      role="switch"
      :aria-checked="isOn"
      :disabled="disabled"
      @click="toggle"
      @focus="focused = true"
      @blur="focused = false"
    >
      <span class="sr-only">{{ label || 'Toggle switch' }}</span>
      <span :class="thumbClasses" />
    </button>
    
    <div v-if="$slots.default || label" class="ml-3">
      <label :class="labelClasses" @click="toggle">
        <slot>{{ label }}</slot>
      </label>
      <p v-if="description" :class="descriptionClasses">
        {{ description }}
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { cn } from '@/utils/cn'
import type { Color, Size } from '@/types'

interface Props {
  modelValue?: boolean
  label?: string
  description?: string
  color?: Color
  size?: Exclude<Size, 'xs' | 'xl'>
  disabled?: boolean
  loading?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: false,
  color: 'primary',
  size: 'md',
  disabled: false,
  loading: false
})

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  change: [value: boolean]
}>()

const focused = ref(false)

const isOn = computed(() => Boolean(props.modelValue))

const switchClasses = computed(() => {
  const baseClasses = [
    'relative inline-flex flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent',
    'transition-colors duration-200 ease-in-out',
    'focus:outline-none focus:ring-2 focus:ring-offset-2',
    'disabled:opacity-50 disabled:cursor-not-allowed'
  ]
  
  // Size classes
  const sizeClasses = {
    sm: 'h-5 w-9',
    md: 'h-6 w-11',
    lg: 'h-7 w-14'
  }
  
  // Color classes based on state
  const getColorClasses = () => {
    if (isOn.value) {
      const onClasses = {
        primary: 'bg-primary-600 focus:ring-primary-500',
        success: 'bg-success-600 focus:ring-success-500',
        warning: 'bg-warning-600 focus:ring-warning-500',
        error: 'bg-error-600 focus:ring-error-500',
        gray: 'bg-gray-600 focus:ring-gray-500'
      }
      return onClasses[props.color]
    } else {
      return 'bg-gray-200 focus:ring-gray-500'
    }
  }
  
  return cn(
    baseClasses,
    sizeClasses[props.size],
    getColorClasses(),
    {
      'animate-pulse': props.loading
    }
  )
})

const thumbClasses = computed(() => {
  const baseClasses = [
    'pointer-events-none inline-block rounded-full bg-white shadow transform ring-0',
    'transition duration-200 ease-in-out'
  ]
  
  // Size and position classes
  const sizePositionClasses = {
    sm: isOn.value ? 'translate-x-4 h-4 w-4' : 'translate-x-0 h-4 w-4',
    md: isOn.value ? 'translate-x-5 h-5 w-5' : 'translate-x-0 h-5 w-5',
    lg: isOn.value ? 'translate-x-7 h-6 w-6' : 'translate-x-0 h-6 w-6'
  }
  
  return cn(
    baseClasses,
    sizePositionClasses[props.size],
    {
      'ring-2 ring-white ring-opacity-60': focused.value && isOn.value
    }
  )
})

const labelClasses = computed(() => {
  return cn('text-sm font-medium text-gray-700 cursor-pointer', {
    'text-gray-400 cursor-not-allowed': props.disabled
  })
})

const descriptionClasses = computed(() => {
  return cn('text-sm text-gray-500', {
    'text-gray-400': props.disabled
  })
})

function toggle() {
  if (!props.disabled && !props.loading) {
    const newValue = !isOn.value
    emit('update:modelValue', newValue)
    emit('change', newValue)
  }
}
</script>