<template>
  <div class="relative">
    <div class="relative">
      <div
        v-if="$slots.leading || icon"
        class="absolute left-0 inset-y-0 flex items-center pl-3 pointer-events-none"
      >
        <slot name="leading">
          <span v-if="icon" class="text-gray-400">
            {{ icon }}
          </span>
        </slot>
      </div>
      
      <input
        :value="modelValue"
        :type="type"
        :placeholder="placeholder"
        :disabled="disabled"
        :readonly="readonly"
        :class="inputClasses"
        v-bind="$attrs"
        @input="handleInput"
        @focus="handleFocus"
        @blur="handleBlur"
      />
      
      <!-- Validation Icon -->
      <div v-if="showValidationIcon && validationState" :class="validationIconClasses">
        <CheckCircleIcon v-if="validationState === 'valid'" class="h-5 w-5 text-success-500" />
        <ExclamationCircleIcon v-if="validationState === 'error'" class="h-5 w-5 text-error-500" />
      </div>

      <div
        v-if="$slots.trailing || iconRight || (clearable && modelValue)"
        class="absolute right-0 inset-y-0 flex items-center pr-3"
      >
        <button
          v-if="clearable && modelValue"
          type="button"
          class="text-gray-400 hover:text-gray-600 focus:outline-none"
          @click="clearInput"
        >
          <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        
        <slot name="trailing">
          <span v-if="iconRight" class="text-gray-400">
            {{ iconRight }}
          </span>
        </slot>
      </div>
    </div>
    
    <p v-if="error" class="mt-1 text-sm text-error-600">
      {{ error }}
    </p>
    
    <p v-else-if="hint" class="mt-1 text-sm text-gray-500">
      {{ hint }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { cn } from '@/utils/cn'
import type { InputProps } from '@/types'

interface Props extends InputProps {
  error?: string
  hint?: string
  showValidationIcon?: boolean
  valid?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  size: 'md',
  color: 'primary',
  variant: 'outline',
  type: 'text',
  disabled: false,
  readonly: false,
  clearable: false,
  showValidationIcon: true
})

const emit = defineEmits<{
  'update:modelValue': [value: string | number]
  focus: [event: FocusEvent]
  blur: [event: FocusEvent]
}>()

const focused = ref(false)

const validationState = computed(() => {
  if (props.error) return 'error'
  if (props.valid) return 'valid'
  return null
})

const validationIconClasses = computed(() => {
  const baseClasses = 'absolute top-1/2 -translate-y-1/2 pointer-events-none flex items-center justify-center'
  
  const hasTrailing = props.iconRight || !!props.$slots?.trailing || (props.clearable && props.modelValue)
  const rightPosition = hasTrailing ? 'right-10' : 'right-3'
  
  return cn(baseClasses, rightPosition)
})

const inputClasses = computed(() => {
  const hasLeading = props.icon || !!props.$slots?.leading
  const hasTrailing = props.iconRight || !!props.$slots?.trailing || (props.clearable && props.modelValue)
  const hasValidationIcon = props.showValidationIcon && validationState.value
  
  const colorClasses = {
    primary: 'focus:border-primary-500/25 focus:ring-primary-500/25',
    success: 'focus:border-success-500/25 focus:ring-success-500/25',
    warning: 'focus:border-warning-500/25 focus:ring-warning-500/25',
    error: 'focus:border-error-500/25 focus:ring-error-500/25',
    gray: 'focus:border-gray-500/25 focus:ring-gray-500/25'
  }
  
  const getVariantClasses = () => {
    switch (props.variant) {
      case 'outline':
        return 'border bg-white'
      case 'filled':
        return 'border-0 bg-gray-50 hover:bg-gray-100 focus:bg-white'
      case 'soft':
        return {
          primary: 'border-0 bg-primary-50 text-primary-900 focus:bg-white',
          success: 'border-0 bg-success-50 text-success-900 focus:bg-white',
          warning: 'border-0 bg-warning-50 text-warning-900 focus:bg-white',
          error: 'border-0 bg-error-50 text-error-900 focus:bg-white',
          gray: 'border-0 bg-gray-50 text-gray-900 focus:bg-white'
        }[props.color] || 'border-0 bg-gray-50 text-gray-900 focus:bg-white'
      case 'ghost':
        return 'border-0 bg-transparent hover:bg-gray-50 focus:bg-white focus:border'
      case 'solid':
        return {
          primary: 'border-0 bg-primary-500 text-white placeholder:text-primary-100',
          success: 'border-0 bg-success-500 text-white placeholder:text-success-100',
          warning: 'border-0 bg-warning-500 text-white placeholder:text-warning-100',
          error: 'border-0 bg-error-500 text-white placeholder:text-error-100',
          gray: 'border-0 bg-gray-500 text-white placeholder:text-gray-100'
        }[props.color] || 'border-0 bg-primary-500 text-white placeholder:text-primary-100'
      case 'text':
        return 'border-0 bg-transparent'
      default:
        return 'border bg-white'
    }
  }
  
  const baseClasses = [
    'block w-full transition-all duration-200',
    'focus:outline-none',
    'disabled:bg-gray-50 disabled:text-gray-500 disabled:cursor-not-allowed disabled:opacity-75',
    'placeholder:text-gray-400',
    '[border-radius:4px]'
  ]
  
  // Add variant-specific styles
  baseClasses.push(getVariantClasses())
  
  // Add focus ring for non-solid variants
  if (props.variant !== 'solid') {
    baseClasses.push('focus:ring-1')
  }
  
  return cn(
    baseClasses,
    !props.error && validationState.value !== 'valid' ? colorClasses[props.color] : '',
    {
      'pl-10': hasLeading,
      'pr-10': hasTrailing && !hasValidationIcon,
      'pr-16': (hasTrailing && hasValidationIcon) || (!hasTrailing && hasValidationIcon),
      'border-error-500 focus:border-error-500/25 focus:ring-error-500/25': props.error && props.variant === 'outline',
      'border-success-500 focus:border-success-500/25 focus:ring-success-500/25': validationState.value === 'valid' && !props.error && props.variant === 'outline',
      'border-gray-300': !props.error && validationState.value !== 'valid' && props.variant === 'outline',
      'px-2 py-1 text-xs': props.size === 'xs',
      'px-3 py-1.5 text-sm': props.size === 'sm',
      'px-3 py-2 text-sm': props.size === 'md',
      'px-4 py-2 text-base': props.size === 'lg',
      'px-4 py-3 text-base': props.size === 'xl'
    }
  )
})

function handleInput(event: Event) {
  const target = event.target as HTMLInputElement
  emit('update:modelValue', target.value)
}

function handleFocus(event: FocusEvent) {
  focused.value = true
  emit('focus', event)
}

function handleBlur(event: FocusEvent) {
  focused.value = false
  emit('blur', event)
}

function clearInput() {
  emit('update:modelValue', '')
}

// Icons
const CheckCircleIcon = {
  template: `
    <svg fill="currentColor" viewBox="0 0 20 20">
      <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
    </svg>
  `
}

const ExclamationCircleIcon = {
  template: `
    <svg fill="currentColor" viewBox="0 0 20 20">
      <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clip-rule="evenodd" />
    </svg>
  `
}
</script>