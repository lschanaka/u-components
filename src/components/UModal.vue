<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition-opacity duration-300 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition-opacity duration-200 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="modelValue"
        :class="overlayClasses"
        @click="handleOverlayClick"
      >
        <div :class="containerClasses">
          <Transition
            enter-active-class="transition-all duration-300 ease-out"
            enter-from-class="opacity-0 scale-95"
            enter-to-class="opacity-100 scale-100"
            leave-active-class="transition-all duration-200 ease-in"
            leave-from-class="opacity-100 scale-100"
            leave-to-class="opacity-0 scale-95"
          >
            <div
              v-if="modelValue"
              :class="modalClasses"
              role="dialog"
              :aria-modal="true"
              :aria-labelledby="titleId"
              @click.stop
            >
              <!-- Header -->
              <div v-if="$slots.header || title || closable" :class="headerClasses">
                <div class="flex-1">
                  <slot name="header">
                    <h3 v-if="title" :id="titleId" :class="titleClasses">
                      {{ title }}
                    </h3>
                  </slot>
                </div>
                
                <button
                  v-if="closable"
                  type="button"
                  :class="closeButtonClasses"
                  @click="close"
                >
                  <span class="sr-only">Close</span>
                  <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              
              <!-- Body -->
              <div :class="bodyClasses">
                <slot />
              </div>
              
              <!-- Footer -->
              <div v-if="$slots.footer" :class="footerClasses">
                <slot name="footer" />
              </div>
              
              <!-- Default Footer -->
              <div v-else-if="showDefaultFooter" :class="footerClasses">
                <div class="flex justify-end space-x-3">
                  <UButton
                    variant="outline"
                    @click="cancel"
                  >
                    {{ cancelText }}
                  </UButton>
                  <UButton
                    :color="confirmColor"
                    :loading="loading"
                    @click="confirm"
                  >
                    {{ confirmText }}
                  </UButton>
                </div>
              </div>
            </div>
          </Transition>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { computed, watch, nextTick } from 'vue'
import { cn } from '@/utils/cn'
import UButton from './UButton.vue'
import type { Color, Size } from '@/types'

interface Props {
  modelValue: boolean
  title?: string
  size?: Size | 'auto'
  maxWidth?: string
  closable?: boolean
  persistent?: boolean
  scrollable?: boolean
  fullscreen?: boolean
  loading?: boolean
  showDefaultFooter?: boolean
  confirmText?: string
  cancelText?: string
  confirmColor?: Color
}

const props = withDefaults(defineProps<Props>(), {
  size: 'md',
  closable: true,
  persistent: false,
  scrollable: false,
  fullscreen: false,
  loading: false,
  showDefaultFooter: false,
  confirmText: 'Confirm',
  cancelText: 'Cancel',
  confirmColor: 'primary'
})

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  close: []
  confirm: []
  cancel: []
}>()

const titleId = `modal-title-${Math.random().toString(36).substr(2, 9)}`

const overlayClasses = computed(() => {
  return cn(
    'fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm z-50',
    'flex items-center justify-center p-4',
    {
      'overflow-y-auto': props.scrollable,
      'items-start': props.scrollable,
      'py-8': props.scrollable
    }
  )
})

const containerClasses = computed(() => {
  return cn('w-full flex items-center justify-center min-h-full', {
    'py-6': !props.fullscreen
  })
})

const modalClasses = computed(() => {
  const baseClasses = [
    'bg-white rounded-lg shadow-elevation-24 overflow-hidden',
    'flex flex-col',
    'transform transition-all'
  ]
  
  const sizeClasses = {
    xs: 'max-w-xs',
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-xl',
    auto: 'max-w-fit'
  }
  
  const conditionalClasses = {
    'w-full h-full max-w-none rounded-none': props.fullscreen,
    'w-full': !props.fullscreen,
    'max-h-[calc(100vh-4rem)]': props.scrollable && !props.fullscreen,
    'max-h-full': !props.scrollable || props.fullscreen
  }
  
  const maxWidthClass = props.maxWidth ? `max-w-[${props.maxWidth}]` : sizeClasses[props.size as keyof typeof sizeClasses]
  
  return cn(baseClasses, !props.fullscreen && maxWidthClass, conditionalClasses)
})

const headerClasses = computed(() => {
  return cn(
    'flex items-center justify-between px-6 py-4',
    'border-b border-gray-200 bg-gray-50'
  )
})

const titleClasses = computed(() => {
  return cn('text-lg font-semibold text-gray-900')
})

const closeButtonClasses = computed(() => {
  return cn(
    'ml-4 text-gray-400 hover:text-gray-600',
    'focus:outline-none focus:ring-2 focus:ring-primary-500 rounded',
    'transition-colors duration-200'
  )
})

const bodyClasses = computed(() => {
  return cn('flex-1 px-6 py-4', {
    'overflow-y-auto': props.scrollable,
    'min-h-0': props.scrollable // Allows flex child to shrink below content size
  })
})

const footerClasses = computed(() => {
  return cn('px-6 py-4 bg-gray-50 border-t border-gray-200')
})

function close() {
  if (props.loading) return
  emit('update:modelValue', false)
  emit('close')
}

function confirm() {
  emit('confirm')
}

function cancel() {
  if (props.loading) return
  emit('update:modelValue', false)
  emit('cancel')
}

function handleOverlayClick() {
  if (!props.persistent && !props.loading) {
    close()
  }
}

// Handle escape key
function handleEscapeKey(event: KeyboardEvent) {
  if (event.key === 'Escape' && props.modelValue && props.closable && !props.persistent && !props.loading) {
    close()
  }
}

// Focus management
function focusFirstElement() {
  nextTick(() => {
    const modal = document.querySelector('[role="dialog"]') as HTMLElement
    if (modal) {
      const focusableElement = modal.querySelector('button, input, select, textarea, [tabindex]:not([tabindex="-1"])') as HTMLElement
      focusableElement?.focus()
    }
  })
}

function trapFocus(event: KeyboardEvent) {
  if (event.key !== 'Tab' || !props.modelValue) return
  
  const modal = document.querySelector('[role="dialog"]') as HTMLElement
  if (!modal) return
  
  const focusableElements = modal.querySelectorAll(
    'button, input, select, textarea, [tabindex]:not([tabindex="-1"])'
  ) as NodeListOf<HTMLElement>
  
  const firstElement = focusableElements[0]
  const lastElement = focusableElements[focusableElements.length - 1]
  
  if (event.shiftKey) {
    if (document.activeElement === firstElement) {
      event.preventDefault()
      lastElement?.focus()
    }
  } else {
    if (document.activeElement === lastElement) {
      event.preventDefault()
      firstElement?.focus()
    }
  }
}

// Body scroll lock
function lockBodyScroll() {
  document.body.style.overflow = 'hidden'
}

function unlockBodyScroll() {
  document.body.style.overflow = ''
}

// Watch for modal open/close
watch(() => props.modelValue, (isOpen) => {
  if (isOpen) {
    lockBodyScroll()
    focusFirstElement()
    document.addEventListener('keydown', handleEscapeKey)
    document.addEventListener('keydown', trapFocus)
  } else {
    unlockBodyScroll()
    document.removeEventListener('keydown', handleEscapeKey)
    document.removeEventListener('keydown', trapFocus)
  }
}, { immediate: true })

// Cleanup on unmount
import { onUnmounted } from 'vue'

onUnmounted(() => {
  unlockBodyScroll()
  document.removeEventListener('keydown', handleEscapeKey)
  document.removeEventListener('keydown', trapFocus)
})
</script>