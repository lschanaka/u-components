<template>
  <div class="relative" ref="containerRef">
    <!-- Label -->
    <label v-if="label" :for="inputId" :class="labelClasses">
      {{ label }}
      <span v-if="required" class="text-error-500 ml-0.5">*</span>
    </label>

    <!-- Color Input Container -->
    <div :class="inputContainerClasses">
      <!-- Color Preview -->
      <button
        type="button"
        :class="colorPreviewClasses"
        :disabled="disabled || readonly"
        @click="togglePicker"
      >
        <div
          :class="colorSwatchClasses"
          :style="{ backgroundColor: displayValue }"
        ></div>
      </button>

      <!-- Text Input -->
      <input
        :id="inputId"
        ref="inputRef"
        v-model="inputValue"
        :class="inputClasses"
        :placeholder="placeholder"
        :disabled="disabled"
        :readonly="readonly"
        :required="required"
        type="text"
        @input="handleInputChange"
        @focus="handleFocus"
        @blur="handleBlur"
      />

      <!-- Format Toggle -->
      <button
        v-if="formatToggle"
        type="button"
        :class="formatButtonClasses"
        :disabled="disabled || readonly"
        @click="toggleFormat"
      >
        {{ currentFormat.toUpperCase() }}
      </button>
    </div>

    <!-- Helper Text / Error -->
    <div v-if="helperText || error" :class="helperClasses">
      {{ error || helperText }}
    </div>

    <!-- Color Picker Dropdown -->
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
          :class="dropdownClasses"
          :style="dropdownStyles"
          @mousedown.prevent
        >
          <!-- Predefined Colors -->
          <div v-if="presetColors.length > 0" class="p-3">
            <h4 class="text-sm font-medium text-gray-700 mb-2">Preset Colors</h4>
            <div class="grid grid-cols-8 gap-1">
              <button
                v-for="color in presetColors"
                :key="color"
                type="button"
                :class="getPresetColorClasses(color)"
                :style="{ backgroundColor: color }"
                @click="selectColor(color)"
                :title="color"
              ></button>
            </div>
          </div>

          <!-- Color Palette -->
          <div v-if="showPalette" class="p-3 border-t border-gray-200">
            <div class="space-y-3">
              <!-- Hue Slider -->
              <div>
                <div class="relative h-4 rounded-md bg-gradient-to-r from-red-500 via-yellow-500 via-green-500 via-cyan-500 via-blue-500 via-purple-500 to-red-500">
                  <div
                    ref="hueSlider"
                    :class="hueHandleClasses"
                    :style="{ left: `${huePosition}%` }"
                    @mousedown="startHueDrag"
                  ></div>
                </div>
              </div>

              <!-- Saturation/Lightness Area -->
              <div class="relative w-full h-32 rounded-md overflow-hidden" :style="{ backgroundColor: hueColor }">
                <!-- White to transparent gradient (saturation) -->
                <div class="absolute inset-0 bg-gradient-to-r from-white to-transparent"></div>
                <!-- Transparent to black gradient (lightness) -->
                <div class="absolute inset-0 bg-gradient-to-t from-black to-transparent"></div>
                
                <div
                  ref="saturationArea"
                  :class="saturationHandleClasses"
                  :style="{ 
                    left: `${saturationPosition}%`, 
                    top: `${lightnessPosition}%` 
                  }"
                  @mousedown="startSaturationDrag"
                ></div>
              </div>

              <!-- Alpha Slider -->
              <div v-if="showAlpha">
                <div class="relative h-4 rounded-md bg-checkerboard" :style="{ backgroundImage: 'linear-gradient(90deg, transparent, ' + rgbColor + ')' }">
                  <div
                    ref="alphaSlider"
                    :class="alphaHandleClasses"
                    :style="{ left: `${alphaPosition}%` }"
                    @mousedown="startAlphaDrag"
                  ></div>
                </div>
              </div>

              <!-- Color Preview -->
              <div class="flex items-center justify-between">
                <div class="flex items-center space-x-2">
                  <div :class="previewClasses" :style="{ backgroundColor: displayValue }"></div>
                  <span class="text-sm font-mono text-gray-600">{{ displayValue }}</span>
                </div>
                <button
                  v-if="clearable"
                  type="button"
                  :class="clearButtonClasses"
                  @click="clearColor"
                >
                  Clear
                </button>
              </div>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch, nextTick, onMounted, onUnmounted } from 'vue'
import { cn } from '@/utils/cn'
import type { Size } from '@/types'

interface Props {
  modelValue?: string
  label?: string
  placeholder?: string
  size?: Size
  disabled?: boolean
  readonly?: boolean
  required?: boolean
  error?: string
  helperText?: string
  clearable?: boolean
  showAlpha?: boolean
  showPalette?: boolean
  formatToggle?: boolean
  presetColors?: string[]
  format?: 'hex' | 'rgb' | 'hsl'
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: '#000000',
  placeholder: 'Select color',
  size: 'md',
  disabled: false,
  readonly: false,
  required: false,
  clearable: true,
  showAlpha: false,
  showPalette: true,
  formatToggle: true,
  presetColors: () => [
    '#000000', '#ffffff', '#f87171', '#fb923c', '#fbbf24', '#34d399',
    '#60a5fa', '#a78bfa', '#f472b6', '#6b7280', '#ef4444', '#f97316',
    '#eab308', '#22c55e', '#3b82f6', '#8b5cf6', '#ec4899', '#9ca3af'
  ],
  format: 'hex'
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
  'change': [value: string]
  'focus': [event: FocusEvent]
  'blur': [event: FocusEvent]
}>()

// Refs
const containerRef = ref<HTMLElement>()
const inputRef = ref<HTMLInputElement>()
const dropdownRef = ref<HTMLElement>()
const hueSlider = ref<HTMLElement>()
const saturationArea = ref<HTMLElement>()
const alphaSlider = ref<HTMLElement>()
const inputId = `color-picker-${Math.random().toString(36).substr(2, 9)}`

// State
const isOpen = ref(false)
const currentFormat = ref(props.format)
const inputValue = ref('')
const dropdownPosition = ref({ x: 0, y: 0 })
const isDragging = ref('')

// HSL values for color picker
const hue = ref(0)
const saturation = ref(100)
const lightness = ref(50)
const alpha = ref(1)

// Computed
const displayValue = computed(() => {
  return props.modelValue || '#000000'
})

const hueColor = computed(() => {
  return `hsl(${hue.value}, 100%, 50%)`
})

const rgbColor = computed(() => {
  const [r, g, b] = hslToRgb(hue.value, saturation.value, lightness.value)
  return `rgb(${r}, ${g}, ${b})`
})

const huePosition = computed(() => (hue.value / 360) * 100)
const saturationPosition = computed(() => saturation.value)
const lightnessPosition = computed(() => 100 - lightness.value)
const alphaPosition = computed(() => alpha.value * 100)

// Styles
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

const inputContainerClasses = computed(() => {
  return cn('relative flex items-center')
})

const colorPreviewClasses = computed(() => {
  const sizeClasses = {
    xs: 'w-6 h-6',
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12',
    xl: 'w-14 h-14'
  }
  
  return cn(
    'rounded-l-md border border-r-0 border-gray-300 p-1',
    'focus:outline-none focus:ring-2 focus:ring-primary-500',
    'disabled:opacity-50 disabled:cursor-not-allowed',
    'hover:border-gray-400 transition-colors duration-200',
    sizeClasses[props.size]
  )
})

const colorSwatchClasses = computed(() => {
  return cn(
    'w-full h-full rounded bg-checkerboard border border-gray-200'
  )
})

const inputClasses = computed(() => {
  const baseClasses = [
    'flex-1 border border-gray-300 rounded-r-md transition-all duration-200',
    'focus:outline-none focus:ring-2 focus:ring-primary-500',
    'disabled:bg-gray-50 disabled:cursor-not-allowed'
  ]
  
  const sizeClasses = {
    xs: 'px-2 py-1 text-xs',
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-3 py-2 text-sm',
    lg: 'px-4 py-2.5 text-base',
    xl: 'px-4 py-3 text-lg'
  }
  
  const stateClasses = {
    'border-error-500 focus:border-error-500 focus:ring-error-500': props.error,
    'focus:border-primary-500': !props.error
  }
  
  return cn(baseClasses, sizeClasses[props.size], stateClasses)
})

const formatButtonClasses = computed(() => {
  return cn(
    'absolute right-2 top-1/2 -translate-y-1/2 px-2 py-1',
    'text-xs font-mono text-gray-500 hover:text-gray-700',
    'bg-gray-100 hover:bg-gray-200 rounded border border-gray-300',
    'transition-colors duration-200 focus:outline-none'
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
    'w-64'
  )
})

const dropdownStyles = computed(() => ({
  left: `${dropdownPosition.value.x}px`,
  top: `${dropdownPosition.value.y}px`
}))

const hueHandleClasses = computed(() => {
  return cn(
    'absolute top-0 w-3 h-4 -ml-1.5 bg-white border border-gray-400 rounded cursor-pointer shadow-sm'
  )
})

const saturationHandleClasses = computed(() => {
  return cn(
    'absolute w-3 h-3 -ml-1.5 -mt-1.5 bg-white border-2 border-gray-400 rounded-full cursor-pointer shadow-sm'
  )
})

const alphaHandleClasses = computed(() => {
  return cn(
    'absolute top-0 w-3 h-4 -ml-1.5 bg-white border border-gray-400 rounded cursor-pointer shadow-sm'
  )
})

const previewClasses = computed(() => {
  return cn('w-8 h-8 rounded border border-gray-200 bg-checkerboard')
})

const clearButtonClasses = computed(() => {
  return cn(
    'px-3 py-1 text-sm text-gray-600 hover:text-gray-800',
    'bg-gray-100 hover:bg-gray-200 rounded border border-gray-300',
    'transition-colors duration-200 focus:outline-none'
  )
})

function getPresetColorClasses(color: string): string {
  const baseClasses = [
    'w-6 h-6 rounded border border-gray-300 cursor-pointer',
    'hover:scale-110 transition-transform duration-200',
    'focus:outline-none focus:ring-2 focus:ring-primary-500'
  ]
  
  const selectedClasses = {
    'ring-2 ring-primary-500': color === displayValue.value
  }
  
  return cn(baseClasses, selectedClasses)
}

// Color conversion functions
function hslToRgb(h: number, s: number, l: number): [number, number, number] {
  h /= 360
  s /= 100
  l /= 100

  const c = (1 - Math.abs(2 * l - 1)) * s
  const x = c * (1 - Math.abs(((h * 6) % 2) - 1))
  const m = l - c / 2

  let r = 0, g = 0, b = 0

  if (0 <= h && h < 1/6) {
    r = c; g = x; b = 0
  } else if (1/6 <= h && h < 2/6) {
    r = x; g = c; b = 0
  } else if (2/6 <= h && h < 3/6) {
    r = 0; g = c; b = x
  } else if (3/6 <= h && h < 4/6) {
    r = 0; g = x; b = c
  } else if (4/6 <= h && h < 5/6) {
    r = x; g = 0; b = c
  } else if (5/6 <= h && h < 1) {
    r = c; g = 0; b = x
  }

  return [
    Math.round((r + m) * 255),
    Math.round((g + m) * 255),
    Math.round((b + m) * 255)
  ]
}

function rgbToHsl(r: number, g: number, b: number): [number, number, number] {
  r /= 255
  g /= 255
  b /= 255

  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  let h = 0, s = 0
  const l = (max + min) / 2

  if (max !== min) {
    const d = max - min
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min)

    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break
      case g: h = (b - r) / d + 2; break
      case b: h = (r - g) / d + 4; break
    }
    h /= 6
  }

  return [Math.round(h * 360), Math.round(s * 100), Math.round(l * 100)]
}

function hexToRgb(hex: string): [number, number, number] | null {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
  return result ? [
    parseInt(result[1], 16),
    parseInt(result[2], 16),
    parseInt(result[3], 16)
  ] : null
}

function rgbToHex(r: number, g: number, b: number): string {
  return '#' + [r, g, b].map(x => {
    const hex = x.toString(16)
    return hex.length === 1 ? '0' + hex : hex
  }).join('')
}

function formatColor(format: string): string {
  const [r, g, b] = hslToRgb(hue.value, saturation.value, lightness.value)
  
  switch (format) {
    case 'hex':
      return rgbToHex(r, g, b)
    case 'rgb':
      return props.showAlpha ? `rgba(${r}, ${g}, ${b}, ${alpha.value})` : `rgb(${r}, ${g}, ${b})`
    case 'hsl':
      return props.showAlpha ? `hsla(${hue.value}, ${saturation.value}%, ${lightness.value}%, ${alpha.value})` : `hsl(${hue.value}, ${saturation.value}%, ${lightness.value}%)`
    default:
      return rgbToHex(r, g, b)
  }
}

// Methods
function togglePicker() {
  if (props.disabled || props.readonly) return
  isOpen.value = !isOpen.value
  if (isOpen.value) {
    nextTick(updateDropdownPosition)
  }
}

function toggleFormat() {
  const formats = ['hex', 'rgb', 'hsl'] as const
  const currentIndex = formats.indexOf(currentFormat.value as any)
  currentFormat.value = formats[(currentIndex + 1) % formats.length]
  updateInputValue()
}

function selectColor(color: string) {
  emit('update:modelValue', color)
  emit('change', color)
  parseColor(color)
  updateInputValue()
}

function clearColor() {
  emit('update:modelValue', '')
  emit('change', '')
  inputValue.value = ''
}

function parseColor(color: string) {
  if (!color) return
  
  if (color.startsWith('#')) {
    const rgb = hexToRgb(color)
    if (rgb) {
      const [h, s, l] = rgbToHsl(rgb[0], rgb[1], rgb[2])
      hue.value = h
      saturation.value = s
      lightness.value = l
    }
  }
}

function updateInputValue() {
  inputValue.value = formatColor(currentFormat.value)
}

function handleInputChange() {
  const value = inputValue.value
  emit('update:modelValue', value)
  emit('change', value)
  parseColor(value)
}

function handleFocus(event: FocusEvent) {
  emit('focus', event)
}

function handleBlur(event: FocusEvent) {
  emit('blur', event)
}

function updateDropdownPosition() {
  if (!containerRef.value || !dropdownRef.value) return
  
  const rect = containerRef.value.getBoundingClientRect()
  const dropdownHeight = dropdownRef.value.offsetHeight
  const windowHeight = window.innerHeight
  const scrollY = window.scrollY
  
  let top = rect.bottom + scrollY + 4
  
  if (rect.bottom + dropdownHeight > windowHeight - 10) {
    top = rect.top + scrollY - dropdownHeight - 4
  }
  
  dropdownPosition.value = {
    x: rect.left + window.scrollX,
    y: top
  }
}

// Drag handlers
function startHueDrag(event: MouseEvent) {
  event.preventDefault()
  isDragging.value = 'hue'
  document.addEventListener('mousemove', handleHueDrag)
  document.addEventListener('mouseup', stopDrag)
}

function handleHueDrag(event: MouseEvent) {
  if (!hueSlider.value || isDragging.value !== 'hue') return
  
  const rect = hueSlider.value.parentElement!.getBoundingClientRect()
  const x = Math.max(0, Math.min(event.clientX - rect.left, rect.width))
  hue.value = (x / rect.width) * 360
  updateColorValue()
}

function startSaturationDrag(event: MouseEvent) {
  event.preventDefault()
  isDragging.value = 'saturation'
  document.addEventListener('mousemove', handleSaturationDrag)
  document.addEventListener('mouseup', stopDrag)
}

function handleSaturationDrag(event: MouseEvent) {
  if (!saturationArea.value || isDragging.value !== 'saturation') return
  
  const rect = saturationArea.value.parentElement!.getBoundingClientRect()
  const x = Math.max(0, Math.min(event.clientX - rect.left, rect.width))
  const y = Math.max(0, Math.min(event.clientY - rect.top, rect.height))
  
  saturation.value = (x / rect.width) * 100
  lightness.value = 100 - (y / rect.height) * 100
  updateColorValue()
}

function startAlphaDrag(event: MouseEvent) {
  event.preventDefault()
  isDragging.value = 'alpha'
  document.addEventListener('mousemove', handleAlphaDrag)
  document.addEventListener('mouseup', stopDrag)
}

function handleAlphaDrag(event: MouseEvent) {
  if (!alphaSlider.value || isDragging.value !== 'alpha') return
  
  const rect = alphaSlider.value.parentElement!.getBoundingClientRect()
  const x = Math.max(0, Math.min(event.clientX - rect.left, rect.width))
  alpha.value = x / rect.width
  updateColorValue()
}

function stopDrag() {
  isDragging.value = ''
  document.removeEventListener('mousemove', handleHueDrag)
  document.removeEventListener('mousemove', handleSaturationDrag)
  document.removeEventListener('mousemove', handleAlphaDrag)
  document.removeEventListener('mouseup', stopDrag)
}

function updateColorValue() {
  const newColor = formatColor(currentFormat.value)
  emit('update:modelValue', newColor)
  emit('change', newColor)
  inputValue.value = newColor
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

// Watch for value changes
watch(() => props.modelValue, (newValue) => {
  if (newValue) {
    parseColor(newValue)
    inputValue.value = newValue
  }
}, { immediate: true })

// Lifecycle
onMounted(() => {
  document.addEventListener('click', handleClickOutside)
  window.addEventListener('scroll', updateDropdownPosition, true)
  window.addEventListener('resize', updateDropdownPosition)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
  window.removeEventListener('scroll', updateDropdownPosition, true)
  window.removeEventListener('resize', updateDropdownPosition)
  document.removeEventListener('mousemove', handleHueDrag)
  document.removeEventListener('mousemove', handleSaturationDrag)
  document.removeEventListener('mousemove', handleAlphaDrag)
  document.removeEventListener('mouseup', stopDrag)
})
</script>

<style scoped>
.bg-checkerboard {
  background-image: 
    linear-gradient(45deg, #ccc 25%, transparent 25%), 
    linear-gradient(-45deg, #ccc 25%, transparent 25%), 
    linear-gradient(45deg, transparent 75%, #ccc 75%), 
    linear-gradient(-45deg, transparent 75%, #ccc 75%);
  background-size: 8px 8px;
  background-position: 0 0, 0 4px, 4px -4px, -4px 0px;
}
</style>