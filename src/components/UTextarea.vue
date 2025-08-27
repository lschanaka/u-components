<template>
  <div class="relative">
    <textarea
      :value="modelValue"
      :placeholder="placeholder"
      :disabled="disabled"
      :readonly="readonly"
      :rows="computedRows"
      :class="textareaClasses"
      v-bind="$attrs"
      @input="handleInput"
      @focus="handleFocus"
      @blur="handleBlur"
    />
    
    <div
      v-if="showCounter"
      :class="counterClasses"
    >
      {{ currentLength }}{{ maxLength ? `/${maxLength}` : '' }}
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
import { computed, ref, nextTick, watch } from 'vue'
import { cn } from '@/utils/cn'
import type { Size } from '@/types'

interface Props {
  modelValue?: string
  placeholder?: string
  size?: Size
  disabled?: boolean
  readonly?: boolean
  autoResize?: boolean
  rows?: number
  minRows?: number
  maxRows?: number
  maxLength?: number
  showCounter?: boolean
  error?: string
  hint?: string
}

const props = withDefaults(defineProps<Props>(), {
  size: 'md',
  disabled: false,
  readonly: false,
  autoResize: false,
  rows: 3,
  minRows: 3,
  maxRows: 10,
  showCounter: false
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
  focus: [event: FocusEvent]
  blur: [event: FocusEvent]
}>()

const focused = ref(false)
const currentRows = ref(props.rows)

const currentLength = computed(() => {
  return props.modelValue?.length || 0
})

const computedRows = computed(() => {
  return props.autoResize ? currentRows.value : props.rows
})

const textareaClasses = computed(() => {
  const baseClasses = [
    'block w-full rounded-md border border-gray-300 shadow-sm resize-none',
    'focus:border-primary-500 focus:ring-2 focus:ring-primary-500 focus:ring-opacity-50 focus:outline-none',
    'disabled:bg-gray-50 disabled:text-gray-500 disabled:cursor-not-allowed',
    'placeholder:text-gray-400',
    'transition-all duration-200',
    'hover:border-gray-400'
  ]
  
  const sizeClasses = {
    xs: 'px-2 py-1 text-xs',
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-3 py-2 text-sm',
    lg: 'px-4 py-2 text-base',
    xl: 'px-4 py-3 text-base'
  }
  
  const conditionalClasses = {
    'border-error-300 focus:border-error-500 focus:ring-2 focus:ring-error-500 focus:ring-opacity-50 focus:outline-none': props.error,
    'resize-y': !props.autoResize,
    'resize-none': props.autoResize,
    'pb-8': props.showCounter
  }
  
  return cn(baseClasses, sizeClasses[props.size], conditionalClasses)
})

const counterClasses = computed(() => {
  return cn(
    'absolute bottom-2 right-3 text-xs',
    {
      'text-error-600': props.maxLength && currentLength.value > props.maxLength,
      'text-warning-600': props.maxLength && currentLength.value > props.maxLength * 0.9,
      'text-gray-500': !props.maxLength || currentLength.value <= props.maxLength * 0.9
    }
  )
})

// Auto-resize functionality
watch(() => props.modelValue, () => {
  if (props.autoResize) {
    nextTick(() => {
      autoResize()
    })
  }
})

function handleInput(event: Event) {
  const target = event.target as HTMLTextAreaElement
  emit('update:modelValue', target.value)
  
  if (props.autoResize) {
    autoResize(target)
  }
}

function handleFocus(event: FocusEvent) {
  focused.value = true
  emit('focus', event)
}

function handleBlur(event: FocusEvent) {
  focused.value = false
  emit('blur', event)
}

function autoResize(textarea?: HTMLTextAreaElement) {
  if (!textarea) {
    textarea = document.activeElement as HTMLTextAreaElement
    if (!textarea || textarea.tagName !== 'TEXTAREA') return
  }
  
  // Reset height to auto to get the correct scrollHeight
  textarea.style.height = 'auto'
  
  // Calculate the number of rows based on scrollHeight
  const lineHeight = parseInt(getComputedStyle(textarea).lineHeight) || 20
  const padding = parseInt(getComputedStyle(textarea).paddingTop) + parseInt(getComputedStyle(textarea).paddingBottom)
  const contentHeight = textarea.scrollHeight - padding
  const calculatedRows = Math.ceil(contentHeight / lineHeight)
  
  // Apply min and max constraints
  const constrainedRows = Math.max(
    props.minRows,
    Math.min(props.maxRows, calculatedRows)
  )
  
  currentRows.value = constrainedRows
  
  // Set the actual height
  textarea.style.height = `${constrainedRows * lineHeight + padding}px`
}
</script>