<template>
  <div class="relative flex items-start">
    <div class="flex items-center h-5">
      <input
        :id="inputId"
        ref="input"
        type="checkbox"
        :name="name"
        :value="value"
        :checked="isChecked"
        :disabled="disabled"
        :class="checkboxClasses"
        v-bind="safeInputAttrs"
        @change="handleChange"
      />
    </div>
    <div v-if="$slots.default || label" class="ml-3 text-sm">
      <label :for="inputId" :class="labelClasses">
        <slot>{{ label }}</slot>
      </label>
      <p v-if="description" :class="descriptionClasses">
        {{ description }}
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch, useAttrs } from 'vue'
import { cn } from '@/utils/cn'
import type { Color } from '@/types'

interface Props {
  modelValue?: boolean | string[] | number[]
  value?: string | number
  label?: string
  description?: string
  color?: Color
  disabled?: boolean
  indeterminate?: boolean
  name?: string
  id?: string
}

const props = withDefaults(defineProps<Props>(), {
  color: 'primary',
  disabled: false,
  indeterminate: false
})

// Prevent attribute inheritance
defineOptions({
  inheritAttrs: false
})

const attrs = useAttrs()

const emit = defineEmits<{
  'update:modelValue': [value: boolean | string[] | number[]]
  change: [checked: boolean, value?: string | number]
}>()

const input = ref<HTMLInputElement>()
const inputId = computed(() => props.id || `checkbox-${Math.random().toString(36).substr(2, 9)}`)

const isChecked = computed(() => {
  if (Array.isArray(props.modelValue)) {
    return props.value !== undefined && props.modelValue.includes(props.value)
  }
  return Boolean(props.modelValue)
})

const checkboxClasses = computed(() => {
  const baseClasses = [
    'h-4 w-4 rounded transition-colors duration-200',
    'focus:outline-none focus:ring-2 focus:ring-offset-2',
    'disabled:opacity-50 disabled:cursor-not-allowed'
  ]
  
  const colorClasses = {
    primary: [
      'text-primary-600 focus:ring-primary-500',
      'border-gray-300 checked:bg-primary-600 checked:border-primary-600',
      'indeterminate:bg-primary-600 indeterminate:border-primary-600'
    ],
    success: [
      'text-success-600 focus:ring-success-500',
      'border-gray-300 checked:bg-success-600 checked:border-success-600',
      'indeterminate:bg-success-600 indeterminate:border-success-600'
    ],
    warning: [
      'text-warning-600 focus:ring-warning-500',
      'border-gray-300 checked:bg-warning-600 checked:border-warning-600',
      'indeterminate:bg-warning-600 indeterminate:border-warning-600'
    ],
    error: [
      'text-error-600 focus:ring-error-500',
      'border-gray-300 checked:bg-error-600 checked:border-error-600',
      'indeterminate:bg-error-600 indeterminate:border-error-600'
    ],
    gray: [
      'text-gray-600 focus:ring-gray-500',
      'border-gray-300 checked:bg-gray-600 checked:border-gray-600',
      'indeterminate:bg-gray-600 indeterminate:border-gray-600'
    ]
  }
  
  return cn(baseClasses, colorClasses[props.color])
})

const labelClasses = computed(() => {
  return cn('font-medium text-gray-700 cursor-pointer', {
    'text-gray-400 cursor-not-allowed': props.disabled
  })
})

const descriptionClasses = computed(() => {
  return cn('text-gray-500', {
    'text-gray-400': props.disabled
  })
})

// Handle indeterminate state
watch(() => props.indeterminate, (newVal) => {
  if (input.value) {
    input.value.indeterminate = newVal
  }
}, { immediate: true })

function handleChange(event: Event) {
  const target = event.target as HTMLInputElement
  const checked = target.checked
  
  if (Array.isArray(props.modelValue) && props.value !== undefined) {
    const currentValue = [...props.modelValue]
    
    if (checked) {
      if (!currentValue.includes(props.value)) {
        currentValue.push(props.value)
      }
    } else {
      const index = currentValue.indexOf(props.value)
      if (index > -1) {
        currentValue.splice(index, 1)
      }
    }
    
    emit('update:modelValue', currentValue)
    emit('change', checked, props.value)
  } else {
    emit('update:modelValue', checked)
    emit('change', checked, props.value)
  }
}

// Filter out attributes that shouldn't be passed to the input element
const safeInputAttrs = computed(() => {
  const { size, ...safeAttrs } = attrs
  return safeAttrs
})
</script>