<template>
  <div class="relative" ref="triggerRef">
    <div @click="toggle" @keydown.enter="toggle" @keydown.space.prevent="toggle">
      <slot name="trigger" :open="isOpen" :close="close" :toggle="toggle">
        <UButton>
          {{ triggerText }}
          <ChevronDownIcon 
            :class="['ml-2 h-4 w-4 transition-transform duration-200', { 'rotate-180': isOpen }]" 
          />
        </UButton>
      </slot>
    </div>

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
          v-if="isOpen"
          ref="dropdownRef"
          :class="dropdownClasses"
          :style="dropdownStyles"
          role="menu"
          :aria-orientation="orientation"
          @click.stop
          @keydown="handleKeydown"
        >
          <div v-if="$slots.header" :class="headerClasses">
            <slot name="header" />
          </div>
          
          <div :class="contentClasses">
            <slot :close="close" />
          </div>
          
          <div v-if="$slots.footer" :class="footerClasses">
            <slot name="footer" />
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, nextTick, onMounted, onUnmounted, useSlots } from 'vue'
import { cn } from '@/utils/cn'
import UButton from './UButton.vue'
import type { Size } from '@/types'

interface Props {
  triggerText?: string
  placement?: 'bottom-start' | 'bottom-end' | 'top-start' | 'top-end' | 'left-start' | 'left-end' | 'right-start' | 'right-end'
  size?: Size
  offset?: number
  disabled?: boolean
  closeOnClick?: boolean
  maxHeight?: string
  minWidth?: string
  maxWidth?: string
}

const props = withDefaults(defineProps<Props>(), {
  triggerText: 'Dropdown',
  placement: 'bottom-start',
  size: 'md',
  offset: 8,
  disabled: false,
  closeOnClick: true,
  maxHeight: '400px',
  minWidth: '200px'
})

const emit = defineEmits<{
  open: []
  close: []
}>()

const slots = useSlots()
const triggerRef = ref<HTMLElement>()
const dropdownRef = ref<HTMLElement>()
const isOpen = ref(false)
const position = ref({ x: 0, y: 0 })

const orientation = computed(() => {
  return props.placement.includes('left') || props.placement.includes('right') ? 'vertical' : 'horizontal'
})

const dropdownClasses = computed(() => {
  const sizeClasses = {
    xs: 'text-xs',
    sm: 'text-sm',
    md: 'text-sm',
    lg: 'text-base',
    xl: 'text-lg'
  }

  return cn(
    'fixed z-50 bg-white border border-gray-200 rounded-md shadow-lg',
    'focus:outline-none',
    sizeClasses[props.size]
  )
})

const dropdownStyles = computed(() => ({
  left: `${position.value.x}px`,
  top: `${position.value.y}px`,
  maxHeight: props.maxHeight,
  minWidth: props.minWidth,
  maxWidth: props.maxWidth,
  overflowY: 'auto'
}))

const headerClasses = computed(() => {
  return cn('px-3 py-2 border-b border-gray-200 bg-gray-50 font-medium text-gray-700')
})

const contentClasses = computed(() => {
  return cn('py-1')
})

const footerClasses = computed(() => {
  return cn('px-3 py-2 border-t border-gray-200 bg-gray-50')
})

function calculatePosition() {
  if (!triggerRef.value || !dropdownRef.value) return

  const triggerRect = triggerRef.value.getBoundingClientRect()
  const dropdownRect = dropdownRef.value.getBoundingClientRect()
  const { innerWidth, innerHeight } = window
  const scrollX = window.pageXOffset
  const scrollY = window.pageYOffset

  let x = 0
  let y = 0

  // Calculate position based on placement
  switch (props.placement) {
    case 'bottom-start':
      x = triggerRect.left
      y = triggerRect.bottom + props.offset
      break
    case 'bottom-end':
      x = triggerRect.right - dropdownRect.width
      y = triggerRect.bottom + props.offset
      break
    case 'top-start':
      x = triggerRect.left
      y = triggerRect.top - dropdownRect.height - props.offset
      break
    case 'top-end':
      x = triggerRect.right - dropdownRect.width
      y = triggerRect.top - dropdownRect.height - props.offset
      break
    case 'left-start':
      x = triggerRect.left - dropdownRect.width - props.offset
      y = triggerRect.top
      break
    case 'left-end':
      x = triggerRect.left - dropdownRect.width - props.offset
      y = triggerRect.bottom - dropdownRect.height
      break
    case 'right-start':
      x = triggerRect.right + props.offset
      y = triggerRect.top
      break
    case 'right-end':
      x = triggerRect.right + props.offset
      y = triggerRect.bottom - dropdownRect.height
      break
  }

  // Viewport boundary adjustments
  if (x < 10) x = 10
  if (x + dropdownRect.width > innerWidth - 10) {
    x = innerWidth - dropdownRect.width - 10
  }
  if (y < 10) y = 10
  if (y + dropdownRect.height > innerHeight - 10) {
    y = innerHeight - dropdownRect.height - 10
  }

  // Add scroll offset
  x += scrollX
  y += scrollY

  position.value = { x, y }
}

function open() {
  if (props.disabled || isOpen.value) return
  
  isOpen.value = true
  emit('open')
  nextTick(() => {
    calculatePosition()
    focusFirstItem()
  })
}

function close() {
  if (!isOpen.value) return
  
  isOpen.value = false
  emit('close')
}

function toggle() {
  if (isOpen.value) {
    close()
  } else {
    open()
  }
}

function focusFirstItem() {
  if (!dropdownRef.value) return
  
  const firstItem = dropdownRef.value.querySelector('[role="menuitem"], button, a, input, select, textarea, [tabindex]:not([tabindex="-1"])') as HTMLElement
  firstItem?.focus()
}

function handleKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') {
    close()
    return
  }

  if (event.key === 'Tab') {
    close()
    return
  }

  const items = Array.from(dropdownRef.value?.querySelectorAll('[role="menuitem"], button, a') || []) as HTMLElement[]
  const currentIndex = items.findIndex(item => item === document.activeElement)

  if (event.key === 'ArrowDown') {
    event.preventDefault()
    const nextIndex = currentIndex < items.length - 1 ? currentIndex + 1 : 0
    items[nextIndex]?.focus()
  } else if (event.key === 'ArrowUp') {
    event.preventDefault()
    const prevIndex = currentIndex > 0 ? currentIndex - 1 : items.length - 1
    items[prevIndex]?.focus()
  }
}

function handleClickOutside(event: Event) {
  if (!triggerRef.value || !dropdownRef.value) return
  
  const target = event.target as Node
  if (!triggerRef.value.contains(target) && !dropdownRef.value.contains(target)) {
    close()
  }
}

function handleScroll() {
  if (isOpen.value) {
    calculatePosition()
  }
}

function handleResize() {
  if (isOpen.value) {
    calculatePosition()
  }
}

// ChevronDownIcon component
const ChevronDownIcon = {
  template: `
    <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
    </svg>
  `
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
  window.addEventListener('scroll', handleScroll, true)
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
  window.removeEventListener('scroll', handleScroll, true)
  window.removeEventListener('resize', handleResize)
})
</script>