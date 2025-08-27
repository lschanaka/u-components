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

        <!-- Multiple Selection Chips -->
        <div v-if="multiple && selectedOptions.length > 0" :class="chipsContainerClasses">
          <UChip
            v-for="(option, index) in selectedOptions"
            :key="`chip-${getOptionValue(option)}-${index}`"
            size="sm"
            variant="tonal"
            closable
            @close="removeOption(option)"
          >
            {{ getOptionLabel(option) }}
          </UChip>
        </div>

        <!-- Input Field -->
        <input
          ref="inputRef"
          :id="inputId"
          v-model="searchQuery"
          :class="inputClasses"
          :placeholder="computedPlaceholder"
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
    <Teleport to="body">
      <Transition
        enter-active-class="transition ease-out duration-200"
        enter-from-class="opacity-0 scale-95"
        enter-to-class="opacity-100 scale-100"
        leave-active-class="transition ease-in duration-150"
        leave-from-class="opacity-100 scale-100"
        leave-to-class="opacity-0 scale-95"
      >
        <div
          v-if="isOpen && !disabled && !readonly"
          ref="dropdownRef"
          :id="`${inputId}-listbox`"
          :class="dropdownClasses"
          :style="dropdownStyles"
          role="listbox"
          @mousedown="handleDropdownMousedown"
        >
          <!-- Create New Option -->
          <div
            v-if="creatable && searchQuery && !exactMatch && canCreateNew"
            :class="createOptionClasses"
            @click="createNewOption"
          >
            <div class="flex items-center space-x-2">
              <PlusIcon class="h-4 w-4 text-primary-600" />
              <span>{{ createText }} "<strong>{{ searchQuery }}</strong>"</span>
            </div>
          </div>

          <!-- No Results -->
          <div v-if="!loading && filteredOptions.length === 0 && !canCreateNew" :class="noResultsClasses">
            <slot name="no-results">
              <span>{{ noResultsText }}</span>
            </slot>
          </div>

          <!-- Options List -->
          <div v-if="!loading && filteredOptions.length > 0" :class="optionsContainerClasses">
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
                <div v-if="multiple" class="flex items-center space-x-3">
                  <UCheckbox 
                    :modelValue="isSelected(option)"
                    size="sm"
                    @click.stop
                    @update:modelValue="selectOption(option)"
                  />
                  <div class="flex-1">
                    <div :class="optionLabelClasses">{{ getOptionLabel(option) }}</div>
                    <div v-if="getOptionDescription(option)" :class="optionDescriptionClasses">
                      {{ getOptionDescription(option) }}
                    </div>
                  </div>
                </div>

                <!-- Single Selection -->
                <div v-else class="flex items-center justify-between">
                  <div class="flex-1">
                    <div :class="optionLabelClasses">{{ getOptionLabel(option) }}</div>
                    <div v-if="getOptionDescription(option)" :class="optionDescriptionClasses">
                      {{ getOptionDescription(option) }}
                    </div>
                  </div>
                  <CheckIcon v-if="isSelected(option)" class="h-4 w-4 text-primary-600 flex-shrink-0 ml-2" />
                </div>
              </slot>
            </div>
          </div>

          <!-- Loading State -->
          <div v-if="loading" :class="loadingClasses">
            <USpinner size="sm" />
            <span>{{ loadingText }}</span>
          </div>

          <!-- Custom Footer -->
          <div v-if="$slots.footer" :class="footerClasses">
            <slot name="footer" />
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch, nextTick, onMounted, onUnmounted, useSlots } from 'vue'
import { cn } from '@/utils/cn'
import USpinner from './USpinner.vue'
import UCheckbox from './UCheckbox.vue'
import UChip from './UChip.vue'
import type { Size } from '@/types'

interface Props {
  modelValue?: any
  options?: any[]
  label?: string
  placeholder?: string
  size?: Size
  disabled?: boolean
  readonly?: boolean
  required?: boolean
  error?: string
  helperText?: string
  clearable?: boolean
  multiple?: boolean
  loading?: boolean
  loadingText?: string
  noResultsText?: string
  createText?: string
  creatable?: boolean
  optionLabel?: string | ((option: any) => string)
  optionValue?: string | ((option: any) => any)
  optionDescription?: string | ((option: any) => string)
  filterFunction?: (option: any, query: string) => boolean
  createFunction?: (query: string) => any
  prependIcon?: any
  minChars?: number
  debounce?: number
  maxHeight?: string
  returnObject?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  options: () => [],
  size: 'md',
  disabled: false,
  readonly: false,
  required: false,
  clearable: true,
  multiple: false,
  loading: false,
  loadingText: 'Loading...',
  noResultsText: 'No results found',
  createText: 'Create',
  creatable: false,
  optionLabel: 'label',
  optionValue: 'value',
  minChars: 0,
  debounce: 300,
  maxHeight: '300px',
  returnObject: false
})

const emit = defineEmits<{
  'update:modelValue': [value: any]
  'search': [query: string]
  'select': [option: any]
  'create': [value: string]
  'clear': []
  'focus': [event: FocusEvent]
  'blur': [event: FocusEvent]
}>()

const slots = useSlots()

// Refs
const containerRef = ref<HTMLElement>()
const inputRef = ref<HTMLInputElement>()
const dropdownRef = ref<HTMLElement>()
const inputId = `combobox-${Math.random().toString(36).substr(2, 9)}`

// State
const isOpen = ref(false)
const isFocused = ref(false)
const searchQuery = ref('')
const highlightedIndex = ref(-1)
const dropdownPosition = ref({ x: 0, y: 0 })
const searchTimeout = ref<number>()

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
  if (searchQuery.value.length < props.minChars) {
    return props.options
  }

  const query = searchQuery.value.toLowerCase()
  
  if (props.filterFunction) {
    return props.options.filter(option => props.filterFunction!(option, searchQuery.value))
  }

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

const exactMatch = computed(() => {
  return filteredOptions.value.some(option => 
    getOptionLabel(option).toLowerCase() === searchQuery.value.toLowerCase()
  )
})

const canCreateNew = computed(() => {
  return props.creatable && searchQuery.value.trim() && !exactMatch.value
})

const computedPlaceholder = computed(() => {
  if (props.multiple && selectedOptions.value.length > 0) {
    return `${selectedOptions.value.length} selected`
  }
  return props.placeholder
})

const displayValue = computed(() => {
  if (searchQuery.value && isFocused.value) return searchQuery.value
  
  if (props.multiple) {
    return ''
  } else {
    const value = props.modelValue
    if (!value) return ''
    const option = props.returnObject ? value : props.options.find(o => getOptionValue(o) === value)
    return option ? getOptionLabel(option) : ''
  }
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

const chipsContainerClasses = computed(() => {
  return cn(
    'flex flex-wrap gap-1 p-1 border border-gray-300 rounded-t-md bg-white',
    { 'border-error-500': props.error }
  )
})

const inputClasses = computed(() => {
  const baseClasses = [
    'w-full rounded-md border border-gray-300 shadow-sm transition-all duration-200',
    'focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500',
    'disabled:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-75',
    'placeholder:text-gray-400'
  ]
  
  const sizeClasses = {
    xs: 'px-2.5 py-1 text-xs',
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-3 py-2 text-sm',
    lg: 'px-4 py-2.5 text-base',
    xl: 'px-4 py-3 text-lg'
  }
  
  const paddingClasses = {
    'pl-10': props.prependIcon || slots.prepend,
    'pr-20': props.clearable
  }
  
  const stateClasses = {
    '!border-error-500 focus:!border-error-500 focus:!ring-error-500': props.error
  }

  const roundingClasses = {
    'rounded-md': !props.multiple || selectedOptions.value.length === 0,
    'rounded-b-md border-t-0': props.multiple && selectedOptions.value.length > 0
  }
  
  return cn(baseClasses, sizeClasses[props.size], paddingClasses, stateClasses, roundingClasses)
})

const clearButtonClasses = computed(() => {
  return cn(
    'absolute right-8 top-1/2 -translate-y-1/2',
    'text-gray-400 hover:text-gray-600 transition-colors duration-200',
    'focus:outline-none'
  )
})

const dropdownButtonClasses = computed(() => {
  return cn(
    'absolute right-2 top-1/2 -translate-y-1/2 p-1',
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
    'fixed z-50 bg-white rounded-md shadow-lg border border-gray-200',
    'overflow-hidden'
  )
})

const dropdownStyles = computed(() => ({
  left: `${dropdownPosition.value.x}px`,
  top: `${dropdownPosition.value.y}px`,
  width: containerRef.value ? `${containerRef.value.offsetWidth}px` : 'auto',
  maxHeight: props.maxHeight
}))

const createOptionClasses = computed(() => {
  return cn(
    'px-3 py-2 cursor-pointer transition-colors duration-200',
    'hover:bg-primary-50 border-b border-gray-200',
    'text-primary-600 font-medium'
  )
})

const optionsContainerClasses = computed(() => {
  return cn('overflow-y-auto py-1')
})

const noResultsClasses = computed(() => {
  return cn('px-3 py-6 text-center text-gray-500 text-sm')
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

function getOptionClasses(option: any, index: number): string {
  const baseClasses = [
    'px-3 py-2 cursor-pointer transition-colors duration-200',
    'hover:bg-gray-50'
  ]
  
  const stateClasses = {
    'bg-primary-50': highlightedIndex.value === index,
    'bg-primary-100': isSelected(option)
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
    searchQuery.value = ''
  } else {
    emit('update:modelValue', value)
    searchQuery.value = getOptionLabel(option)
    isOpen.value = false
  }
  
  emit('select', option)
}

function removeOption(option: any) {
  if (props.multiple) {
    const currentValues = [...selectedOptions.value]
    const value = props.returnObject ? option : getOptionValue(option)
    const index = currentValues.findIndex(v => {
      if (props.returnObject) {
        return JSON.stringify(v) === JSON.stringify(value)
      }
      return v === value
    })
    
    if (index >= 0) {
      currentValues.splice(index, 1)
      emit('update:modelValue', currentValues)
    }
  }
}

function createNewOption() {
  const query = searchQuery.value.trim()
  if (!query) return
  
  let newOption: any
  
  if (props.createFunction) {
    newOption = props.createFunction(query)
  } else {
    newOption = typeof props.optionLabel === 'string' 
      ? { [props.optionLabel]: query, [props.optionValue as string]: query }
      : query
  }
  
  emit('create', query)
  selectOption(newOption)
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
  if (isOpen.value) {
    nextTick(() => {
      updateDropdownPosition()
      highlightedIndex.value = -1
    })
  }
}

function handleInput(event: Event) {
  const target = event.target as HTMLInputElement
  searchQuery.value = target.value
  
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
      if (!props.multiple) {
        searchQuery.value = displayValue.value
      }
    }
  }, 200)
}

function handleKeydown(event: KeyboardEvent) {
  const totalOptions = filteredOptions.value.length + (canCreateNew.value ? 1 : 0)
  
  switch (event.key) {
    case 'ArrowDown':
      event.preventDefault()
      if (!isOpen.value) {
        isOpen.value = true
      } else {
        highlightedIndex.value = Math.min(highlightedIndex.value + 1, totalOptions - 1)
      }
      break
      
    case 'ArrowUp':
      event.preventDefault()
      if (highlightedIndex.value > 0) {
        highlightedIndex.value--
      } else if (canCreateNew.value) {
        highlightedIndex.value = -1
      }
      break
      
    case 'Enter':
      event.preventDefault()
      if (highlightedIndex.value === -1 && canCreateNew.value) {
        createNewOption()
      } else if (highlightedIndex.value >= 0 && highlightedIndex.value < filteredOptions.value.length) {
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
  if (!containerRef.value || !dropdownRef.value) return
  
  const rect = containerRef.value.getBoundingClientRect()
  const dropdownHeight = dropdownRef.value.offsetHeight
  const windowHeight = window.innerHeight
  const scrollY = window.scrollY
  
  let top = rect.bottom + scrollY + 4
  
  // Check if dropdown would go off bottom of viewport
  if (rect.bottom + dropdownHeight > windowHeight - 10) {
    // Position above input
    top = rect.top + scrollY - dropdownHeight - 4
  }
  
  dropdownPosition.value = {
    x: rect.left + window.scrollX,
    y: top
  }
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

function handleDropdownMousedown(event: MouseEvent) {
  // Only prevent default if the click is not on an option
  const target = event.target as HTMLElement
  if (!target.closest('[role="option"]') && !target.closest('.create-option')) {
    event.preventDefault()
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

const PlusIcon = {
  template: `
    <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
    </svg>
  `
}
</script>