<template>
  <div class="relative">
    <div v-if="label || $slots.label" class="mb-2">
      <label :class="labelClasses">
        <slot name="label">{{ label }}</slot>
      </label>
    </div>
    
    <div class="relative">
      <!-- Track -->
      <div :class="trackClasses" @click="handleTrackClick">
        <!-- Progress -->
        <div :class="progressClasses" :style="progressStyles" />
        
        <!-- Min Thumb (for range) -->
        <div
          v-if="range"
          ref="minThumbRef"
          :class="thumbClasses"
          :style="{ left: `${minPercentage}%` }"
          :tabindex="disabled ? -1 : 0"
          role="slider"
          :aria-valuemin="min"
          :aria-valuemax="max"
          :aria-valuenow="Array.isArray(modelValue) ? modelValue[0] : min"
          :aria-label="minLabel || 'Minimum value'"
          @mousedown="startDrag($event, 'min')"
          @keydown="handleKeydown($event, 'min')"
          @focus="activeThumb = 'min'"
          @blur="activeThumb = null"
        >
          <div :class="thumbInnerClasses" />
        </div>
        
        <!-- Max Thumb (single or range) -->
        <div
          ref="maxThumbRef"
          :class="thumbClasses"
          :style="{ left: `${maxPercentage}%` }"
          :tabindex="disabled ? -1 : 0"
          role="slider"
          :aria-valuemin="min"
          :aria-valuemax="max"
          :aria-valuenow="Array.isArray(modelValue) ? modelValue[1] : modelValue"
          :aria-label="maxLabel || (range ? 'Maximum value' : 'Value')"
          @mousedown="startDrag($event, 'max')"
          @keydown="handleKeydown($event, 'max')"
          @focus="activeThumb = 'max'"
          @blur="activeThumb = null"
        >
          <div :class="thumbInnerClasses" />
        </div>
      </div>
      
      <!-- Ticks -->
      <div v-if="showTicks && step" class="relative mt-2">
        <div
          v-for="tick in ticks"
          :key="tick.value"
          class="absolute w-px h-2 bg-gray-300"
          :style="{ left: `${tick.percentage}%` }"
        />
      </div>
      
      <!-- Labels -->
      <div v-if="showLabels" class="flex justify-between mt-2 text-sm text-gray-600">
        <span>{{ min }}</span>
        <span>{{ max }}</span>
      </div>
      
      <!-- Current Values -->
      <div v-if="showValue" class="mt-2 text-sm text-gray-700">
        <span v-if="range">
          {{ Array.isArray(modelValue) ? `${modelValue[0]} - ${modelValue[1]}` : `${min} - ${max}` }}
        </span>
        <span v-else>
          {{ modelValue || min }}
        </span>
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
import { computed, ref, onMounted, onUnmounted } from 'vue'
import { cn } from '@/utils/cn'
import type { Color, Size } from '@/types'

interface Props {
  modelValue?: number | [number, number]
  min?: number
  max?: number
  step?: number
  range?: boolean
  disabled?: boolean
  color?: Color
  size?: Size
  label?: string
  minLabel?: string
  maxLabel?: string
  showTicks?: boolean
  showLabels?: boolean
  showValue?: boolean
  error?: string
  hint?: string
}

const props = withDefaults(defineProps<Props>(), {
  min: 0,
  max: 100,
  step: 1,
  range: false,
  disabled: false,
  color: 'primary',
  size: 'md',
  showTicks: false,
  showLabels: false,
  showValue: false
})

const emit = defineEmits<{
  'update:modelValue': [value: number | [number, number]]
  change: [value: number | [number, number]]
}>()

const minThumbRef = ref<HTMLDivElement>()
const maxThumbRef = ref<HTMLDivElement>()
const activeThumb = ref<'min' | 'max' | null>(null)
const isDragging = ref(false)
const dragThumb = ref<'min' | 'max' | null>(null)

const currentMin = computed(() => {
  if (props.range && Array.isArray(props.modelValue)) {
    return props.modelValue[0]
  }
  return props.min
})

const currentMax = computed(() => {
  if (props.range && Array.isArray(props.modelValue)) {
    return props.modelValue[1]
  }
  return typeof props.modelValue === 'number' ? props.modelValue : props.min
})

const minPercentage = computed(() => {
  return ((currentMin.value - props.min) / (props.max - props.min)) * 100
})

const maxPercentage = computed(() => {
  return ((currentMax.value - props.min) / (props.max - props.min)) * 100
})

const progressStyles = computed(() => {
  if (props.range) {
    return {
      left: `${minPercentage.value}%`,
      width: `${maxPercentage.value - minPercentage.value}%`
    }
  }
  return {
    left: '0%',
    width: `${maxPercentage.value}%`
  }
})

const ticks = computed(() => {
  if (!props.showTicks || !props.step) return []
  
  const ticksArray = []
  for (let value = props.min; value <= props.max; value += props.step) {
    ticksArray.push({
      value,
      percentage: ((value - props.min) / (props.max - props.min)) * 100
    })
  }
  return ticksArray
})

const labelClasses = computed(() => {
  return cn('block text-sm font-medium text-gray-700', {
    'text-gray-400': props.disabled
  })
})

const trackClasses = computed(() => {
  const baseClasses = 'relative w-full rounded-full cursor-pointer'
  
  const sizeClasses = {
    xs: 'h-1',
    sm: 'h-2',
    md: 'h-3',
    lg: 'h-4',
    xl: 'h-5'
  }
  
  return cn(
    baseClasses,
    sizeClasses[props.size],
    'bg-gray-200',
    {
      'cursor-not-allowed opacity-50': props.disabled
    }
  )
})

const progressClasses = computed(() => {
  const baseClasses = 'absolute top-0 rounded-full h-full'
  
  const colorClasses = {
    primary: 'bg-primary-500',
    success: 'bg-success-500',
    warning: 'bg-warning-500',
    error: 'bg-error-500',
    gray: 'bg-gray-500'
  }
  
  return cn(baseClasses, colorClasses[props.color])
})

const thumbClasses = computed(() => {
  const baseClasses = [
    'absolute top-1/2 transform -translate-y-1/2 -translate-x-1/2',
    'focus:outline-none focus:ring-2 focus:ring-offset-2',
    'transition-all duration-150'
  ]
  
  const sizeClasses = {
    xs: 'w-4 h-4',
    sm: 'w-5 h-5',
    md: 'w-6 h-6',
    lg: 'w-7 h-7',
    xl: 'w-8 h-8'
  }
  
  const colorClasses = {
    primary: 'focus:ring-primary-500',
    success: 'focus:ring-success-500',
    warning: 'focus:ring-warning-500',
    error: 'focus:ring-error-500',
    gray: 'focus:ring-gray-500'
  }
  
  return cn(
    baseClasses,
    sizeClasses[props.size],
    colorClasses[props.color],
    {
      'cursor-pointer': !props.disabled,
      'cursor-not-allowed opacity-50': props.disabled
    }
  )
})

const thumbInnerClasses = computed(() => {
  const baseClasses = 'w-full h-full rounded-full border-2 border-white shadow-md'
  
  const colorClasses = {
    primary: 'bg-primary-500',
    success: 'bg-success-500',
    warning: 'bg-warning-500',
    error: 'bg-error-500',
    gray: 'bg-gray-500'
  }
  
  return cn(baseClasses, colorClasses[props.color])
})

function handleTrackClick(event: MouseEvent) {
  if (props.disabled) return
  
  const rect = (event.currentTarget as HTMLElement).getBoundingClientRect()
  const percentage = (event.clientX - rect.left) / rect.width
  const value = Math.round((percentage * (props.max - props.min) + props.min) / props.step) * props.step
  const clampedValue = Math.max(props.min, Math.min(props.max, value))
  
  if (props.range) {
    const currentValues = Array.isArray(props.modelValue) ? props.modelValue : [props.min, props.max]
    const [minVal, maxVal] = currentValues
    
    // Determine which thumb to move based on distance
    const distanceToMin = Math.abs(clampedValue - minVal)
    const distanceToMax = Math.abs(clampedValue - maxVal)
    
    if (distanceToMin <= distanceToMax) {
      updateValue(clampedValue, 'min')
    } else {
      updateValue(clampedValue, 'max')
    }
  } else {
    updateValue(clampedValue, 'max')
  }
}

function startDrag(event: MouseEvent, thumb: 'min' | 'max') {
  if (props.disabled) return
  
  isDragging.value = true
  dragThumb.value = thumb
  activeThumb.value = thumb
  
  document.addEventListener('mousemove', handleDrag)
  document.addEventListener('mouseup', stopDrag)
  event.preventDefault()
}

function handleDrag(event: MouseEvent) {
  if (!isDragging.value || !dragThumb.value) return
  
  // Find the track element by traversing up from the thumb
  const thumbElement = dragThumb.value === 'min' ? minThumbRef.value : maxThumbRef.value
  if (!thumbElement) return
  
  const track = thumbElement.parentElement
  if (!track) return
  
  const rect = track.getBoundingClientRect()
  const percentage = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width))
  const value = Math.round((percentage * (props.max - props.min) + props.min) / props.step) * props.step
  const clampedValue = Math.max(props.min, Math.min(props.max, value))
  
  updateValue(clampedValue, dragThumb.value)
}

function stopDrag() {
  isDragging.value = false
  dragThumb.value = null
  document.removeEventListener('mousemove', handleDrag)
  document.removeEventListener('mouseup', stopDrag)
}

function handleKeydown(event: KeyboardEvent, thumb: 'min' | 'max') {
  if (props.disabled) return
  
  const currentValue = thumb === 'min' ? currentMin.value : currentMax.value
  let newValue = currentValue
  
  switch (event.key) {
    case 'ArrowRight':
    case 'ArrowUp':
      newValue = Math.min(props.max, currentValue + props.step)
      event.preventDefault()
      break
    case 'ArrowLeft':
    case 'ArrowDown':
      newValue = Math.max(props.min, currentValue - props.step)
      event.preventDefault()
      break
    case 'Home':
      newValue = props.min
      event.preventDefault()
      break
    case 'End':
      newValue = props.max
      event.preventDefault()
      break
  }
  
  if (newValue !== currentValue) {
    updateValue(newValue, thumb)
  }
}

function updateValue(value: number, thumb: 'min' | 'max') {
  if (props.range) {
    const currentValues = Array.isArray(props.modelValue) ? [...props.modelValue] : [props.min, props.max]
    
    if (thumb === 'min') {
      currentValues[0] = Math.min(value, currentValues[1])
    } else {
      currentValues[1] = Math.max(value, currentValues[0])
    }
    
    emit('update:modelValue', currentValues as [number, number])
    emit('change', currentValues as [number, number])
  } else {
    emit('update:modelValue', value)
    emit('change', value)
  }
}

onUnmounted(() => {
  document.removeEventListener('mousemove', handleDrag)
  document.removeEventListener('mouseup', stopDrag)
})
</script>