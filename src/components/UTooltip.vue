<template>
  <div 
    ref="triggerRef"
    class="relative inline-block"
    @mouseenter="showTooltip"
    @mouseleave="hideTooltip"
    @focus="showTooltip"
    @blur="hideTooltip"
  >
    <slot />
    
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
          v-if="isVisible"
          ref="tooltipRef"
          :class="tooltipClasses"
          :style="tooltipStyles"
          role="tooltip"
          :aria-hidden="!isVisible"
        >
          <div :class="contentClasses">
            <slot name="content">
              {{ text }}
            </slot>
          </div>
          <div :class="arrowClasses" :style="arrowStyles" />
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, nextTick, onMounted, onUnmounted } from 'vue'
import { cn } from '@/utils/cn'
import type { Color } from '@/types'

interface Props {
  text?: string
  placement?: 'top' | 'bottom' | 'left' | 'right' | 'top-start' | 'top-end' | 'bottom-start' | 'bottom-end'
  color?: Color | 'dark'
  disabled?: boolean
  delay?: number
  hideDelay?: number
  offset?: number
  arrow?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  placement: 'top',
  color: 'dark',
  disabled: false,
  delay: 100,
  hideDelay: 0,
  offset: 8,
  arrow: true
})

const triggerRef = ref<HTMLElement>()
const tooltipRef = ref<HTMLElement>()
const isVisible = ref(false)
const showTimeout = ref<number>()
const hideTimeout = ref<number>()
const position = ref({ x: 0, y: 0 })
const arrowPosition = ref({ x: 0, y: 0 })

const tooltipClasses = computed(() => {
  const baseClasses = 'fixed z-50 px-2 py-1 text-sm font-medium rounded shadow-lg pointer-events-none'
  
  const colorClasses = {
    dark: 'bg-gray-900 text-white',
    primary: 'bg-primary-600 text-white',
    success: 'bg-success-600 text-white',
    warning: 'bg-warning-600 text-white',
    error: 'bg-error-600 text-white',
    gray: 'bg-gray-600 text-white'
  }
  
  return cn(baseClasses, colorClasses[props.color])
})

const contentClasses = computed(() => {
  return cn('relative z-10')
})

const arrowClasses = computed(() => {
  if (!props.arrow) return 'hidden'
  
  const baseClasses = 'absolute w-2 h-2 rotate-45'
  
  const colorClasses = {
    dark: 'bg-gray-900',
    primary: 'bg-primary-600',
    success: 'bg-success-600',
    warning: 'bg-warning-600',
    error: 'bg-error-600',
    gray: 'bg-gray-600'
  }
  
  return cn(baseClasses, colorClasses[props.color])
})

const tooltipStyles = computed(() => ({
  left: `${position.value.x}px`,
  top: `${position.value.y}px`
}))

const arrowStyles = computed(() => {
  if (!props.arrow) return {}
  
  return {
    left: `${arrowPosition.value.x}px`,
    top: `${arrowPosition.value.y}px`
  }
})

function showTooltip() {
  if (props.disabled) return
  
  clearTimeout(hideTimeout.value)
  
  if (props.delay > 0) {
    showTimeout.value = window.setTimeout(() => {
      isVisible.value = true
      nextTick(updatePosition)
    }, props.delay)
  } else {
    isVisible.value = true
    nextTick(updatePosition)
  }
}

function hideTooltip() {
  clearTimeout(showTimeout.value)
  
  if (props.hideDelay > 0) {
    hideTimeout.value = window.setTimeout(() => {
      isVisible.value = false
    }, props.hideDelay)
  } else {
    isVisible.value = false
  }
}

function updatePosition() {
  if (!triggerRef.value || !tooltipRef.value) return
  
  const triggerRect = triggerRef.value.getBoundingClientRect()
  const tooltipRect = tooltipRef.value.getBoundingClientRect()
  const { innerWidth, innerHeight } = window
  const scrollX = window.pageXOffset
  const scrollY = window.pageYOffset
  
  let x = 0
  let y = 0
  let arrowX = 0
  let arrowY = 0
  
  // Calculate position based on placement
  switch (props.placement) {
    case 'top':
      x = triggerRect.left + triggerRect.width / 2 - tooltipRect.width / 2
      y = triggerRect.top - tooltipRect.height - props.offset
      arrowX = tooltipRect.width / 2 - 4
      arrowY = tooltipRect.height - 1
      break
      
    case 'top-start':
      x = triggerRect.left
      y = triggerRect.top - tooltipRect.height - props.offset
      arrowX = 16
      arrowY = tooltipRect.height - 1
      break
      
    case 'top-end':
      x = triggerRect.right - tooltipRect.width
      y = triggerRect.top - tooltipRect.height - props.offset
      arrowX = tooltipRect.width - 20
      arrowY = tooltipRect.height - 1
      break
      
    case 'bottom':
      x = triggerRect.left + triggerRect.width / 2 - tooltipRect.width / 2
      y = triggerRect.bottom + props.offset
      arrowX = tooltipRect.width / 2 - 4
      arrowY = -4
      break
      
    case 'bottom-start':
      x = triggerRect.left
      y = triggerRect.bottom + props.offset
      arrowX = 16
      arrowY = -4
      break
      
    case 'bottom-end':
      x = triggerRect.right - tooltipRect.width
      y = triggerRect.bottom + props.offset
      arrowX = tooltipRect.width - 20
      arrowY = -4
      break
      
    case 'left':
      x = triggerRect.left - tooltipRect.width - props.offset
      y = triggerRect.top + triggerRect.height / 2 - tooltipRect.height / 2
      arrowX = tooltipRect.width - 1
      arrowY = tooltipRect.height / 2 - 4
      break
      
    case 'right':
      x = triggerRect.right + props.offset
      y = triggerRect.top + triggerRect.height / 2 - tooltipRect.height / 2
      arrowX = -4
      arrowY = tooltipRect.height / 2 - 4
      break
  }
  
  // Adjust for viewport boundaries
  if (x < 10) x = 10
  if (x + tooltipRect.width > innerWidth - 10) x = innerWidth - tooltipRect.width - 10
  if (y < 10) y = 10
  if (y + tooltipRect.height > innerHeight - 10) y = innerHeight - tooltipRect.height - 10
  
  // Add scroll offset
  x += scrollX
  y += scrollY
  
  position.value = { x, y }
  arrowPosition.value = { x: arrowX, y: arrowY }
}

function handleScroll() {
  if (isVisible.value) {
    updatePosition()
  }
}

function handleResize() {
  if (isVisible.value) {
    updatePosition()
  }
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, true)
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll, true)
  window.removeEventListener('resize', handleResize)
  clearTimeout(showTimeout.value)
  clearTimeout(hideTimeout.value)
})
</script>