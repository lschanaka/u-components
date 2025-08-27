<template>
  <div class="relative" ref="selectRef">
    <button
      type="button"
      :class="selectClasses"
      :aria-expanded="isOpen"
      :aria-haspopup="true"
      :disabled="disabled"
      @click="toggle"
      @keydown.enter.prevent="toggle"
      @keydown.space.prevent="toggle"
      @keydown.escape="close"
      @keydown.arrow-down.prevent="highlightNext"
      @keydown.arrow-up.prevent="highlightPrevious"
    >
      <span class="flex items-center">
        <slot name="prepend" />
        
        <span v-if="multiple && selectedOptions.length > 0" class="flex flex-wrap gap-1">
          <UChip
            v-for="option in selectedOptions.slice(0, maxChips)"
            :key="getOptionValue(option)"
            :label="getOptionLabel(option)"
            size="sm"
            closable
            @close="removeOption(option)"
          />
          <UChip
            v-if="selectedOptions.length > maxChips"
            :label="`+${selectedOptions.length - maxChips} more`"
            size="sm"
            variant="outlined"
          />
        </span>
        
        <span v-else-if="selectedOptions.length > 0" class="block truncate">
          {{ getOptionLabel(selectedOptions[0]) }}
        </span>
        
        <span v-else :class="placeholderClasses">
          {{ placeholder }}
        </span>
      </span>
      
      <!-- Validation Icon -->
      <div v-if="showValidationIcon && validationState" :class="validationIconClasses">
        <CheckCircleIcon v-if="validationState === 'valid'" class="h-5 w-5 text-success-500" />
        <ExclamationCircleIcon v-if="validationState === 'error'" class="h-5 w-5 text-error-500" />
      </div>

      <span class="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
        <slot name="append">
          <svg
            :class="chevronClasses"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
          </svg>
        </slot>
      </span>
    </button>

    <!-- Dropdown -->
    <Transition
      enter-active-class="transition ease-out duration-100"
      enter-from-class="opacity-0 scale-95"
      enter-to-class="opacity-100 scale-100"
      leave-active-class="transition ease-in duration-75"
      leave-from-class="opacity-100 scale-100"
      leave-to-class="opacity-0 scale-95"
    >
      <div v-if="isOpen" :class="dropdownClasses">
        <!-- Search -->
        <div v-if="searchable" class="p-2">
          <UInput
            v-model="searchQuery"
            placeholder="Search options..."
            size="sm"
            @keydown.escape.stop="close"
            @keydown.arrow-down.prevent.stop="highlightNext"
            @keydown.arrow-up.prevent.stop="highlightPrevious"
            @keydown.enter.prevent.stop="selectHighlighted"
          />
        </div>
        
        <!-- Options -->
        <ul class="max-h-60 overflow-auto py-1" role="listbox">
          <li
            v-for="(option, index) in filteredOptions"
            :key="getOptionValue(option)"
            :class="getOptionClasses(option, index)"
            role="option"
            :aria-selected="isSelected(option)"
            @click="selectOption(option)"
            @mouseenter="highlightedIndex = index"
          >
            <div class="flex items-center">
              <input
                v-if="multiple"
                type="checkbox"
                :checked="isSelected(option)"
                class="h-4 w-4 text-primary-600 rounded border-gray-300 mr-3"
                tabindex="-1"
              />
              
              <slot name="option" :option="option" :selected="isSelected(option)">
                <span class="block truncate">
                  {{ getOptionLabel(option) }}
                </span>
              </slot>
            </div>
          </li>
          
          <li v-if="filteredOptions.length === 0" class="px-3 py-2 text-gray-500 text-sm">
            No options found
          </li>
        </ul>
      </div>
    </Transition>
    
    <p v-if="error" class="mt-1 text-sm text-error-600">
      {{ error }}
    </p>
    
    <p v-else-if="hint" class="mt-1 text-sm text-gray-500">
      {{ hint }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch, nextTick, onMounted, onUnmounted } from 'vue'
import { cn } from '@/utils/cn'
import UInput from './UInput.vue'
import UChip from './UChip.vue'
import type { Size, Color, Variant } from '@/types'

export interface SelectOption {
  label: string
  value: any
  disabled?: boolean
  [key: string]: any
}

interface Props {
  modelValue?: any | any[]
  options?: SelectOption[] | string[] | number[]
  placeholder?: string
  multiple?: boolean
  searchable?: boolean
  clearable?: boolean
  disabled?: boolean
  size?: Size
  color?: Color
  variant?: Variant
  maxChips?: number
  optionLabel?: string
  optionValue?: string
  error?: string
  hint?: string
  showValidationIcon?: boolean
  valid?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  options: () => [],
  placeholder: 'Select option...',
  multiple: false,
  searchable: false,
  clearable: false,
  disabled: false,
  size: 'md',
  maxChips: 3,
  optionLabel: 'label',
  optionValue: 'value',
  showValidationIcon: true,
  color: 'primary',
  variant: 'outline'
})

const emit = defineEmits<{
  'update:modelValue': [value: any | any[]]
  change: [value: any | any[]]
}>()

const selectRef = ref<HTMLDivElement>()
const isOpen = ref(false)
const searchQuery = ref('')
const highlightedIndex = ref(-1)

const normalizedOptions = computed(() => {
  if (!Array.isArray(props.options)) {
    return []
  }
  return props.options.map(option => {
    if (typeof option === 'string' || typeof option === 'number') {
      return { label: String(option), value: option }
    }
    return option
  })
})

const filteredOptions = computed(() => {
  if (!props.searchable || !searchQuery.value) {
    return normalizedOptions.value
  }
  
  const query = searchQuery.value.toLowerCase()
  return normalizedOptions.value.filter(option => 
    getOptionLabel(option).toLowerCase().includes(query)
  )
})

const selectedOptions = computed(() => {
  if (!props.modelValue) return []
  
  const values = props.multiple 
    ? (Array.isArray(props.modelValue) ? props.modelValue : [props.modelValue])
    : [props.modelValue]
  
  return normalizedOptions.value.filter(option => 
    values.includes(getOptionValue(option))
  )
})

const validationState = computed(() => {
  if (props.error) return 'error'
  if (props.valid) return 'valid'
  return null
})

const validationIconClasses = computed(() => {
  const baseClasses = 'absolute top-1/2 -translate-y-1/2 pointer-events-none flex items-center justify-center right-8'
  return cn(baseClasses)
})

const selectClasses = computed(() => {
  const hasValidationIcon = props.showValidationIcon && validationState.value
  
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
    'relative w-full cursor-pointer py-2 pl-3 text-left',
    'focus:outline-none',
    'disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-gray-500',
    'transition-colors duration-200',
    '[border-radius:4px]'
  ]
  
  // Add variant-specific styles
  baseClasses.push(getVariantClasses())
  
  // Add focus ring for non-solid variants
  if (props.variant !== 'solid') {
    baseClasses.push('focus-visible:ring-2')
  }
  
  const sizeClasses = {
    xs: 'px-2 py-1 text-xs',
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-3 py-2 text-sm',
    lg: 'px-4 py-2 text-base',
    xl: 'px-4 py-3 text-base'
  }
  
  const colorClasses = {
    primary: 'focus-visible:border-primary-500/25 focus-visible:ring-primary-500/25',
    success: 'focus-visible:border-success-500/25 focus-visible:ring-success-500/25',
    warning: 'focus-visible:border-warning-500/25 focus-visible:ring-warning-500/25',
    error: 'focus-visible:border-error-500/25 focus-visible:ring-error-500/25',
    gray: 'focus-visible:border-gray-500/25 focus-visible:ring-gray-500/25'
  }
  
  const conditionalClasses = {
    'pr-10': !hasValidationIcon,
    'pr-16': hasValidationIcon,
    'border-gray-300': !props.error && validationState.value !== 'valid',
    'border-error-500 focus-visible:border-error-500/25 focus-visible:ring-error-500/25': props.error,
    'border-success-500 focus-visible:border-success-500/25 focus-visible:ring-success-500/25': validationState.value === 'valid' && !props.error,
    [colorClasses[props.color]]: !props.error && validationState.value !== 'valid'
  }
  
  return cn(
    baseClasses,
    sizeClasses[props.size],
    !props.error && validationState.value !== 'valid' ? colorClasses[props.color] : '',
    conditionalClasses
  )
})

const dropdownClasses = computed(() => {
  return cn(
    'absolute z-10 mt-1 w-full bg-white shadow-lg ring-1 ring-black ring-opacity-5',
    'focus:outline-none',
    '[border-radius:4px]'
  )
})

const chevronClasses = computed(() => {
  return cn('h-5 w-5 text-gray-400 transition-transform duration-200', {
    'transform rotate-180': isOpen.value
  })
})

const placeholderClasses = computed(() => {
  return cn('text-gray-400')
})

function getOptionLabel(option: SelectOption): string {
  if (typeof option === 'string') return option
  return option[props.optionLabel] || String(option.value || option.label || option)
}

function getOptionValue(option: SelectOption): any {
  if (typeof option === 'string' || typeof option === 'number') return option
  return option[props.optionValue] ?? option.value ?? option.label
}

function getOptionClasses(option: SelectOption, index: number) {
  return cn(
    'cursor-pointer select-none relative px-3 py-2 text-sm',
    'hover:bg-primary-50 hover:text-primary-900',
    {
      'bg-primary-100 text-primary-900': index === highlightedIndex.value,
      'bg-primary-500 text-white': isSelected(option),
      'text-gray-400 cursor-not-allowed': option.disabled
    }
  )
}

function isSelected(option: SelectOption): boolean {
  const optionValue = getOptionValue(option)
  
  if (props.multiple) {
    const values = Array.isArray(props.modelValue) ? props.modelValue : [props.modelValue]
    return values.includes(optionValue)
  }
  
  return props.modelValue === optionValue
}

function toggle() {
  if (props.disabled) return
  isOpen.value = !isOpen.value
  
  if (isOpen.value) {
    nextTick(() => {
      highlightedIndex.value = -1
    })
  }
}

function close() {
  isOpen.value = false
  searchQuery.value = ''
  highlightedIndex.value = -1
}

function selectOption(option: SelectOption) {
  if (option.disabled) return
  
  const optionValue = getOptionValue(option)
  
  if (props.multiple) {
    const currentValues = Array.isArray(props.modelValue) ? [...props.modelValue] : []
    const index = currentValues.indexOf(optionValue)
    
    if (index > -1) {
      currentValues.splice(index, 1)
    } else {
      currentValues.push(optionValue)
    }
    
    emit('update:modelValue', currentValues)
    emit('change', currentValues)
  } else {
    emit('update:modelValue', optionValue)
    emit('change', optionValue)
    close()
  }
}

function removeOption(option: SelectOption) {
  if (!props.multiple) return
  
  const optionValue = getOptionValue(option)
  const currentValues = Array.isArray(props.modelValue) ? [...props.modelValue] : []
  const index = currentValues.indexOf(optionValue)
  
  if (index > -1) {
    currentValues.splice(index, 1)
    emit('update:modelValue', currentValues)
    emit('change', currentValues)
  }
}

function highlightNext() {
  if (filteredOptions.value.length === 0) return
  highlightedIndex.value = Math.min(highlightedIndex.value + 1, filteredOptions.value.length - 1)
}

function highlightPrevious() {
  highlightedIndex.value = Math.max(highlightedIndex.value - 1, 0)
}

function selectHighlighted() {
  if (highlightedIndex.value >= 0 && highlightedIndex.value < filteredOptions.value.length) {
    selectOption(filteredOptions.value[highlightedIndex.value])
  }
}

// Click outside to close
function handleClickOutside(event: Event) {
  if (selectRef.value && !selectRef.value.contains(event.target as Node)) {
    close()
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})

// Reset search when closed
watch(isOpen, (newValue) => {
  if (!newValue) {
    searchQuery.value = ''
    highlightedIndex.value = -1
  }
})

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