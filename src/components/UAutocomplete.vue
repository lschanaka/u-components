<template>
  <div class="relative" ref="containerRef">
    <div :class="wrapperClasses">
      <!-- Label -->
      <label v-if="label" :for="inputId" :class="labelClasses">
        {{ label }}
        <span v-if="required" class="text-error-500 ml-0.5">*</span>
      </label>

      <!-- Input Container -->
      <div :class="inputContainerClasses">
        <!-- Prepend Icon -->
        <div v-if="$slots.prepend || prependIcon" class="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none">
          <slot name="prepend">
            <component v-if="prependIcon" :is="prependIcon" class="h-5 w-5 text-gray-400" />
          </slot>
        </div>

        <!-- Chips Display (Multiple with Chips) -->
        <div v-if="multiple && chips && selectedOptions.length > 0" :class="chipsContainerClasses">
          <template v-for="(option, index) in displayedChips" :key="getOptionValue(option)">
            <UChip
              :size="smallChips ? 'xs' : 'sm'"
              :closable="closableChips && !disabled && !readonly"
              :color="getChipColor(option)"
              @close="removeOption(option)"
            >
              <slot name="chip" :option="option" :index="index">
                {{ getOptionLabel(option) }}
              </slot>
            </UChip>
          </template>
          
          <!-- More Chips Indicator -->
          <UChip
            v-if="hiddenChipsCount > 0"
            :size="smallChips ? 'xs' : 'sm'"
            color="secondary"
            variant="outline"
          >
            +{{ hiddenChipsCount }} more
          </UChip>
        </div>

        <!-- Input Field -->
        <input
          ref="inputRef"
          :id="inputId"
          v-model="searchQuery"
          :class="inputClasses"
          :placeholder="effectivePlaceholder"
          :disabled="disabled"
          :readonly="readonly"
          :required="required"
          :aria-expanded="isOpen"
          :aria-controls="`${inputId}-listbox`"
          :aria-activedescendant="highlightedIndex >= 0 ? `${inputId}-option-${highlightedIndex}` : undefined"
          :aria-invalid="!!error"
          :aria-describedby="helperText || error ? `${inputId}-helper` : undefined"
          autocomplete="off"
          role="combobox"
          @input="handleInput"
          @focus="handleFocus"
          @blur="handleBlur"
          @keydown="handleKeydown"
        />

        <!-- Validation Icon -->
        <div v-if="!loading && showValidationIcon && validationState" :class="validationIconClasses">
          <CheckCircleIcon v-if="validationState === 'valid'" class="h-5 w-5 text-success-500" />
          <ExclamationCircleIcon v-if="validationState === 'error'" class="h-5 w-5 text-error-500" />
        </div>

        <!-- Loading Spinner -->
        <div v-if="loading" class="absolute right-10 top-1/2 -translate-y-1/2">
          <USpinner size="xs" />
        </div>

        <!-- Clear Button -->
        <button
          v-if="clearable && (searchQuery || modelValue)"
          type="button"
          :class="clearButtonClasses"
          @click="clear"
          tabindex="-1"
        >
          <CloseIcon class="h-4 w-4" />
        </button>

        <!-- Dropdown Arrow -->
        <button
          type="button"
          :class="dropdownButtonClasses"
          @click="toggleDropdown"
          :disabled="disabled || readonly"
          tabindex="-1"
        >
          <ChevronDownIcon :class="['h-4 w-4 transition-transform duration-200', { 'rotate-180': isOpen }]" />
        </button>
      </div>

      <!-- Helper Text / Error -->
      <div v-if="helperText || error" :id="`${inputId}-helper`" :class="helperClasses">
        {{ error || helperText }}
      </div>
    </div>

    <!-- Dropdown Menu -->
    <!-- Temporarily removed Teleport for debugging -->
    <div
      v-if="isOpen && !disabled && !readonly"
      ref="dropdownRef"
      :id="`${inputId}-listbox`"
      :class="dropdownClasses"
      :style="dropdownDebugStyles"
      role="listbox"
      @mousedown="handleDropdownMousedown"
    >
          <!-- No Results -->
          <div v-if="!loading && filteredOptions.length === 0" :class="noResultsClasses">
            <slot name="no-results">
              <span>{{ noResultsText }}</span>
            </slot>
          </div>

          <!-- Options List -->
          <div v-else-if="!loading" :class="optionsContainerClasses">
            <div
              v-for="(option, index) in filteredOptions"
              :key="getOptionValue(option)"
              :id="`${inputId}-option-${index}`"
              :class="getOptionClasses(option, index)"
              role="option"
              :aria-selected="isSelected(option)"
              @click="selectOption(option)"
              @mouseenter="highlightedIndex = index"
            >
              <slot name="option" :option="option" :index="index" :selected="isSelected(option)" :highlighted="highlightedIndex === index">
                <!-- Checkbox for Multiple -->
                <div v-if="multiple" class="flex items-start space-x-3">
                  <UCheckbox 
                    :modelValue="isSelected(option)"
                    size="sm"
                    @click.stop
                    @update:modelValue="selectOption(option)"
                    class="mt-0.5"
                  />
                  <div class="flex-1 min-w-0">
                    <div :class="optionLabelClasses">{{ getOptionLabel(option) }}</div>
                    <div v-if="getOptionDescription(option)" :class="optionDescriptionClasses">
                      {{ getOptionDescription(option) }}
                    </div>
                  </div>
                </div>

                <!-- Single Selection -->
                <div v-else class="flex items-start justify-between">
                  <div class="flex-1 min-w-0">
                    <div :class="optionLabelClasses">{{ getOptionLabel(option) }}</div>
                    <div v-if="getOptionDescription(option)" :class="optionDescriptionClasses">
                      {{ getOptionDescription(option) }}
                    </div>
                  </div>
                  <CheckIcon v-if="isSelected(option)" class="h-4 w-4 text-primary-600 flex-shrink-0 ml-2 mt-0.5" />
                </div>
              </slot>
            </div>
          </div>

          <!-- Loading State -->
          <div v-else :class="loadingClasses">
            <USpinner size="sm" />
            <span>{{ loadingText }}</span>
          </div>

          <!-- Custom Footer -->
          <div v-if="$slots.footer" :class="footerClasses">
            <slot name="footer" />
          </div>
    </div>
    <!-- End of temporarily modified dropdown -->
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch, nextTick, onMounted, onUnmounted, useSlots } from 'vue'
import { cn } from '@/utils/cn'
import USpinner from './USpinner.vue'
import UCheckbox from './UCheckbox.vue'
import UChip from './UChip.vue'
import type { Size, Color, Variant } from '@/types'

interface Props {
  modelValue?: any
  options?: any[]
  label?: string
  placeholder?: string
  size?: Size
  color?: Color
  variant?: Variant
  disabled?: boolean
  readonly?: boolean
  required?: boolean
  error?: string
  helperText?: string
  clearable?: boolean
  multiple?: boolean
  searchable?: boolean
  loading?: boolean
  loadingText?: string
  noResultsText?: string
  optionLabel?: string | ((option: any) => string)
  optionValue?: string | ((option: any) => any)
  optionDescription?: string | ((option: any) => string)
  filterFunction?: (option: any, query: string) => boolean
  chips?: boolean
  closableChips?: boolean
  smallChips?: boolean
  maxChips?: number
  returnObject?: boolean
  itemTitle?: string
  itemValue?: string
  itemProps?: boolean
  hideSelected?: boolean
  hideNoData?: boolean
  maxHeight?: string
  menuProps?: Record<string, any>
  persistent?: boolean
  autoSelectFirst?: boolean
  delimiters?: string[]
  prependIcon?: any
  minChars?: number
  debounce?: number
  showValidationIcon?: boolean
  valid?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  options: () => [],
  size: 'md',
  disabled: false,
  readonly: false,
  required: false,
  clearable: true,
  multiple: false,
  searchable: true,
  loading: false,
  loadingText: 'Loading...',
  noResultsText: 'No results found',
  optionLabel: 'label',
  optionValue: 'value',
  minChars: 0,
  debounce: 300,
  maxHeight: '300px',
  returnObject: false,
  showValidationIcon: true,
  color: 'primary',
  variant: 'outline'
})

const emit = defineEmits<{
  'update:modelValue': [value: any]
  'search': [query: string]
  'select': [option: any]
  'clear': []
  'focus': [event: FocusEvent]
  'blur': [event: FocusEvent]
  'chip-remove': [option: any]
}>()

const slots = useSlots()

// Refs
const containerRef = ref<HTMLElement>()
const inputRef = ref<HTMLInputElement>()
const dropdownRef = ref<HTMLElement>()
const inputId = `autocomplete-${Math.random().toString(36).substr(2, 9)}`

// State
const isOpen = ref(false)
const isFocused = ref(false)
const searchQuery = ref('')
const highlightedIndex = ref(-1)
const dropdownPosition = ref({ x: 0, y: 0, width: 0 })
const searchTimeout = ref<number>()
const isOpenedByButton = ref(false)

// Get option label
function getOptionLabel(option: any): string {
  if (!option) return ''
  if (typeof props.optionLabel === 'function') {
    return props.optionLabel(option)
  }
  if (typeof option === 'string') return option
  return option[props.optionLabel] || ''
}

// Get option value
function getOptionValue(option: any): any {
  if (!option) return null
  if (typeof props.optionValue === 'function') {
    return props.optionValue(option)
  }
  if (typeof option === 'string' || typeof option === 'number') return option
  return option[props.optionValue]
}

// Get option description
function getOptionDescription(option: any): string {
  if (!option || !props.optionDescription) return ''
  if (typeof props.optionDescription === 'function') {
    return props.optionDescription(option)
  }
  return option[props.optionDescription] || ''
}

// Computed
const filteredOptions = computed(() => {
  // If dropdown is opened by button click, always show all options
  if (isOpenedByButton.value) {
    return props.options
  }

  // If not searchable or below minimum characters, show all options
  if (!props.searchable || searchQuery.value.length < props.minChars) {
    return props.options
  }

  const query = searchQuery.value.toLowerCase()
  
  // If there's a custom filter function, use it
  if (props.filterFunction) {
    return props.options.filter(option => props.filterFunction!(option, searchQuery.value))
  }

  // Default filtering by label and description
  return props.options.filter(option => {
    const label = getOptionLabel(option).toLowerCase()
    const description = getOptionDescription(option).toLowerCase()
    return label.includes(query) || description.includes(query)
  })
})

const selectedOptions = computed(() => {
  if (!props.modelValue) return []
  if (props.multiple) {
    return Array.isArray(props.modelValue) ? props.modelValue : [props.modelValue]
  }
  return [props.modelValue]
})

const displayValue = computed(() => {
  if (searchQuery.value && isFocused.value) return searchQuery.value
  
  if (props.multiple) {
    const selected = selectedOptions.value
    if (selected.length === 0) return ''
    if (selected.length === 1) {
      const option = props.returnObject ? selected[0] : props.options.find(o => getOptionValue(o) === selected[0])
      return option ? getOptionLabel(option) : ''
    }
    return `${selected.length} selected`
  } else {
    const value = props.modelValue
    if (!value) return ''
    const option = props.returnObject ? value : props.options.find(o => getOptionValue(o) === value)
    return option ? getOptionLabel(option) : ''
  }
})

const displayedChips = computed(() => {
  if (!props.chips || !props.multiple) return []
  const chips = selectedOptions.value
  return props.maxChips ? chips.slice(0, props.maxChips) : chips
})

const hiddenChipsCount = computed(() => {
  if (!props.chips || !props.multiple || !props.maxChips) return 0
  return Math.max(0, selectedOptions.value.length - props.maxChips)
})

const effectivePlaceholder = computed(() => {
  if (props.multiple && props.chips && selectedOptions.value.length > 0) {
    return ''
  }
  return props.placeholder
})

const chipsContainerClasses = computed(() => {
  return cn(
    'flex flex-wrap gap-1 mb-2',
    {
      'gap-0.5': props.smallChips
    }
  )
})

// Styles
const wrapperClasses = computed(() => 'w-full')

const labelClasses = computed(() => {
  const sizeClasses = {
    xs: 'text-xs',
    sm: 'text-sm',
    md: 'text-sm',
    lg: 'text-base',
    xl: 'text-lg'
  }
  
  return cn(
    'block font-medium text-gray-700 mb-1',
    sizeClasses[props.size]
  )
})

const inputContainerClasses = computed(() => 'relative')

const inputClasses = computed(() => {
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
    'w-full transition-all duration-200',
    'focus:outline-none',
    'disabled:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-75',
    'placeholder:text-gray-400',
    '[border-radius:4px]'
  ]

  // Add variant-specific styles
  baseClasses.push(getVariantClasses())

  // Add focus ring for non-solid variants
  if (props.variant !== 'solid') {
    baseClasses.push('focus:ring-1')
  }
  
  const sizeClasses = {
    xs: 'px-2.5 py-1 text-xs',
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-3 py-2 text-sm',
    lg: 'px-4 py-2.5 text-base',
    xl: 'px-4 py-3 text-lg'
  }
  
  const paddingClasses = {
    'pl-10': props.prependIcon || slots.prepend,
    'pr-20': props.clearable && !props.showValidationIcon,
    'pr-24': props.showValidationIcon && !props.clearable,
    'pr-32': props.clearable && props.showValidationIcon
  }
  
  const colorClasses = {
    primary: 'focus:border-primary-500/25 focus:ring-primary-500/25',
    success: 'focus:border-success-500/25 focus:ring-success-500/25',
    warning: 'focus:border-warning-500/25 focus:ring-warning-500/25',
    error: 'focus:border-error-500/25 focus:ring-error-500/25',
    gray: 'focus:border-gray-500/25 focus:ring-gray-500/25'
  }
  
  const stateClasses = {
    'border-error-500 focus:border-error-500/25 focus:ring-error-500/25': props.error,
    'border-success-500 focus:border-success-500/25 focus:ring-success-500/25': validationState.value === 'valid' && !props.error,
    'border-gray-300': !props.error && validationState.value !== 'valid',
    [colorClasses[props.color]]: !props.error && validationState.value !== 'valid'
  }
  
  return cn(
    baseClasses,
    sizeClasses[props.size],
    paddingClasses,
    !props.error && validationState.value !== 'valid' ? colorClasses[props.color] : '',
    stateClasses
  )
})

const clearButtonClasses = computed(() => {
  return cn(
    'absolute right-8 top-1/2 -translate-y-1/2 z-10',
    'text-gray-400 hover:text-gray-600 transition-colors duration-200',
    'focus:outline-none'
  )
})

const dropdownButtonClasses = computed(() => {
  return cn(
    'absolute right-2 top-1/2 -translate-y-1/2 p-1 z-10',
    'text-gray-400 hover:text-gray-600 transition-colors duration-200',
    'focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed'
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

const dropdownClasses = computed(() => {
  return cn(
    'fixed bg-white shadow-lg border border-gray-200',
    'overflow-hidden z-50',
    '[border-radius:4px]'
  )
})

const dropdownDebugStyles = computed(() => ({
  position: 'fixed',
  left: `${dropdownPosition.value.x}px`,
  top: `${dropdownPosition.value.y}px`,
  width: dropdownPosition.value.width ? `${dropdownPosition.value.width}px` : '200px',
  maxHeight: props.maxHeight,
  zIndex: 9999
}))

const dropdownStyles = computed(() => ({
  left: `${dropdownPosition.value.x}px`,
  top: `${dropdownPosition.value.y}px`,
  width: containerRef.value ? `${containerRef.value.offsetWidth}px` : 'auto',
  maxHeight: props.maxHeight
}))

const optionsContainerClasses = computed(() => {
  return cn('overflow-y-auto py-1')
})

const noResultsClasses = computed(() => {
  return cn('px-3 py-6 text-center text-gray-500 text-sm flex items-center justify-center')
})

const loadingClasses = computed(() => {
  return cn('flex items-center justify-center space-x-2 px-3 py-6 text-gray-500 text-sm')
})

const footerClasses = computed(() => {
  return cn('border-t border-gray-200 p-2')
})

const optionLabelClasses = computed(() => {
  const sizeClasses = {
    xs: 'text-xs',
    sm: 'text-sm',
    md: 'text-sm',
    lg: 'text-base',
    xl: 'text-lg'
  }
  
  return cn('font-medium', sizeClasses[props.size])
})

const optionDescriptionClasses = computed(() => {
  const sizeClasses = {
    xs: 'text-xs',
    sm: 'text-xs',
    md: 'text-xs',
    lg: 'text-sm',
    xl: 'text-base'
  }
  
  return cn('text-gray-500 mt-0.5', sizeClasses[props.size])
})

const validationState = computed(() => {
  if (props.error) return 'error'
  if (props.valid) return 'valid'
  if (props.required && props.modelValue) return 'valid'
  return null
})

const validationIconClasses = computed(() => {
  const baseClasses = 'absolute top-1/2 -translate-y-1/2 pointer-events-none flex items-center justify-center'
  
  // Calculate position based on what other icons are present
  let rightPosition = 'right-10' // Base position next to dropdown arrow
  
  if (props.clearable && (searchQuery.value || props.modelValue)) {
    rightPosition = 'right-14' // Position between clear button and dropdown
  }
  
  return cn(baseClasses, rightPosition)
})

function getOptionClasses(option: any, index: number): string {
  const baseClasses = [
    'px-3 py-2.5 cursor-pointer transition-colors duration-200',
    'hover:bg-gray-50 focus:bg-gray-50 focus:outline-none'
  ]
  
  const stateClasses = {
    'bg-primary-50': highlightedIndex.value === index,
    'bg-primary-100': isSelected(option) && !props.multiple
  }
  
  return cn(baseClasses, stateClasses)
}

// Methods
function isSelected(option: any): boolean {
  const value = props.returnObject ? option : getOptionValue(option)
  
  if (props.multiple) {
    return selectedOptions.value.some(v => {
      if (props.returnObject) {
        return JSON.stringify(v) === JSON.stringify(value)
      }
      return v === value
    })
  }
  
  if (props.returnObject) {
    return JSON.stringify(props.modelValue) === JSON.stringify(value)
  }
  return props.modelValue === value
}

function selectOption(option: any) {
  console.log('selectOption called:', option)
  const value = props.returnObject ? option : getOptionValue(option)
  
  if (props.multiple) {
    const currentValues = [...selectedOptions.value]
    const index = currentValues.findIndex(v => {
      if (props.returnObject) {
        return JSON.stringify(v) === JSON.stringify(value)
      }
      return v === value
    })
    
    if (index >= 0) {
      currentValues.splice(index, 1)
    } else {
      currentValues.push(value)
    }
    
    emit('update:modelValue', currentValues)
  } else {
    emit('update:modelValue', value)
    searchQuery.value = getOptionLabel(option)
    isOpen.value = false
  }
  
  emit('select', option)
}

function clear() {
  searchQuery.value = ''
  emit('update:modelValue', props.multiple ? [] : null)
  emit('clear')
  inputRef.value?.focus()
}

function toggleDropdown() {
  if (props.disabled || props.readonly) return
  
  isOpen.value = !isOpen.value
  console.log('toggleDropdown:', isOpen.value, 'options:', props.options?.length, 'filteredOptions:', filteredOptions.value?.length, 'dropdownRef:', dropdownRef.value)
  
  if (isOpen.value) {
    isOpenedByButton.value = true
    // Update position immediately with containerRef, then again after dropdown renders
    updateDropdownPosition()
    nextTick(() => {
      updateDropdownPosition() // Update again after DOM render
      highlightedIndex.value = -1
    })
  } else {
    isOpenedByButton.value = false
  }
}

function handleInput(event: Event) {
  const target = event.target as HTMLInputElement
  searchQuery.value = target.value
  
  // Reset button-opened flag when user starts typing
  if (isOpenedByButton.value) {
    isOpenedByButton.value = false
  }
  
  if (!isOpen.value && searchQuery.value.length >= props.minChars) {
    isOpen.value = true
  }
  
  // Debounced search
  clearTimeout(searchTimeout.value)
  searchTimeout.value = window.setTimeout(() => {
    emit('search', searchQuery.value)
  }, props.debounce)
  
  highlightedIndex.value = -1
  nextTick(updateDropdownPosition)
}

function handleFocus(event: FocusEvent) {
  isFocused.value = true
  emit('focus', event)
  
  if (props.minChars === 0) {
    isOpen.value = true
    nextTick(updateDropdownPosition)
  }
}

function handleBlur(event: FocusEvent) {
  isFocused.value = false
  emit('blur', event)
  
  // Delay to allow click events to process
  setTimeout(() => {
    if (!isFocused.value) {
      isOpen.value = false
      isOpenedByButton.value = false
      if (!props.multiple) {
        searchQuery.value = displayValue.value
      }
    }
  }, 200)
}

function handleKeydown(event: KeyboardEvent) {
  switch (event.key) {
    case 'ArrowDown':
      event.preventDefault()
      if (!isOpen.value) {
        isOpen.value = true
      } else {
        highlightedIndex.value = Math.min(highlightedIndex.value + 1, filteredOptions.value.length - 1)
      }
      break
      
    case 'ArrowUp':
      event.preventDefault()
      if (highlightedIndex.value > 0) {
        highlightedIndex.value--
      }
      break
      
    case 'Enter':
      event.preventDefault()
      if (highlightedIndex.value >= 0 && highlightedIndex.value < filteredOptions.value.length) {
        selectOption(filteredOptions.value[highlightedIndex.value])
      }
      break
      
    case 'Escape':
      event.preventDefault()
      isOpen.value = false
      highlightedIndex.value = -1
      break
      
    case 'Tab':
      isOpen.value = false
      break
  }
}

function updateDropdownPosition() {
  if (!containerRef.value) return
  
  const rect = containerRef.value.getBoundingClientRect()
  const windowHeight = window.innerHeight
  const windowWidth = window.innerWidth
  const dropdownHeight = 300 // Estimate dropdown height
  
  // Check if there's enough space below
  const spaceBelow = windowHeight - rect.bottom
  const spaceAbove = rect.top
  
  let top: number
  
  // Always position above if not enough space below
  if (spaceBelow < dropdownHeight) {
    top = rect.top - dropdownHeight - 4 // Position above when no space below
  } else {
    top = rect.bottom + 4 // Position below when space available
  }
  
  let left = rect.left
  
  // Keep dropdown within viewport bounds horizontally
  if (left + rect.width > windowWidth) {
    left = windowWidth - rect.width - 10 // Adjust if would overflow right
  }
  
  dropdownPosition.value = {
    x: Math.max(10, left), // Ensure minimum 10px from left edge
    y: Math.max(10, top),  // Ensure minimum 10px from top edge
    width: rect.width      // Match the container width exactly
  }
  
  console.log('dropdown position FIXED:', dropdownPosition.value, 'rect:', rect, 'spaceBelow:', spaceBelow, 'spaceAbove:', spaceAbove)
}

function handleClickOutside(event: Event) {
  const target = event.target as Node
  if (
    containerRef.value &&
    !containerRef.value.contains(target) &&
    dropdownRef.value &&
    !dropdownRef.value.contains(target)
  ) {
    isOpen.value = false
  }
}

function handleScroll() {
  if (isOpen.value) {
    updateDropdownPosition()
  }
}

// Watch for value changes
watch(() => props.modelValue, (newValue) => {
  if (!props.multiple && !isFocused.value) {
    const option = props.returnObject ? newValue : props.options.find(o => getOptionValue(o) === newValue)
    searchQuery.value = option ? getOptionLabel(option) : ''
  }
}, { immediate: true })

// Lifecycle
onMounted(() => {
  document.addEventListener('click', handleClickOutside)
  window.addEventListener('scroll', handleScroll, true)
  window.addEventListener('resize', updateDropdownPosition)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
  window.removeEventListener('scroll', handleScroll, true)
  window.removeEventListener('resize', updateDropdownPosition)
  clearTimeout(searchTimeout.value)
})

// Chip-related methods
function removeOption(optionToRemove: any) {
  if (props.disabled || props.readonly) return
  
  const currentValue = Array.isArray(props.modelValue) ? props.modelValue : []
  const valueToRemove = getOptionValue(optionToRemove)
  
  const newValue = currentValue.filter(value => {
    const currentOptionValue = props.returnObject ? getOptionValue(value) : value
    return currentOptionValue !== valueToRemove
  })
  
  emit('update:modelValue', newValue)
  emit('chip-remove', optionToRemove)
  inputRef.value?.focus()
}

function getChipColor(option: any): string {
  // Allow custom chip colors via slot or prop
  return 'primary'
}

function handleDropdownMousedown(event: MouseEvent) {
  // Only prevent default if the click is not on an option
  const target = event.target as HTMLElement
  if (!target.closest('[role="option"]')) {
    event.preventDefault()
  }
}

// Icons
const ChevronDownIcon = {
  template: `
    <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
    </svg>
  `
}

const CloseIcon = {
  template: `
    <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
    </svg>
  `
}

const CheckIcon = {
  template: `
    <svg class="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
      <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
    </svg>
  `
}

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