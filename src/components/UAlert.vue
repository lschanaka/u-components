<template>
  <Transition
    enter-active-class="transition ease-out duration-300"
    enter-from-class="opacity-0 transform scale-95"
    enter-to-class="opacity-100 transform scale-100"
    leave-active-class="transition ease-in duration-200"
    leave-from-class="opacity-100 transform scale-100"
    leave-to-class="opacity-0 transform scale-95"
  >
    <div v-if="!dismissed" :class="alertClasses" role="alert">
      <div class="flex">
        <div v-if="showIcon" class="flex-shrink-0">
          <component :is="iconComponent" :class="iconClasses" />
        </div>
        
        <div class="flex-1" :class="{ 'ml-3': showIcon }">
          <h3 v-if="title" :class="titleClasses">
            {{ title }}
          </h3>
          
          <div :class="contentClasses">
            <slot>
              {{ text }}
            </slot>
          </div>
          
          <div v-if="$slots.actions" class="mt-4">
            <div class="flex space-x-2">
              <slot name="actions" />
            </div>
          </div>
        </div>
        
        <div v-if="closable" class="ml-auto pl-3">
          <div class="-mx-1.5 -my-1.5">
            <button
              type="button"
              :class="closeButtonClasses"
              @click="handleClose"
            >
              <span class="sr-only">Dismiss</span>
              <svg class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { computed, ref, h } from 'vue'
import { cn } from '@/utils/cn'
import type { Color } from '@/types'

interface Props {
  type?: Color
  variant?: 'filled' | 'outlined' | 'tonal'
  title?: string
  text?: string
  closable?: boolean
  icon?: boolean | string
  prominent?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  type: 'primary',
  variant: 'tonal',
  closable: false,
  icon: true,
  prominent: false
})

const emit = defineEmits<{
  close: []
}>()

const dismissed = ref(false)

const showIcon = computed(() => {
  return props.icon !== false
})

const iconComponent = computed(() => {
  if (typeof props.icon === 'string') {
    return props.icon
  }
  
  const icons = {
    primary: () => h('svg', {
      class: 'h-5 w-5',
      fill: 'none',
      stroke: 'currentColor',
      viewBox: '0 0 24 24'
    }, [
      h('path', {
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
        'stroke-width': '2',
        d: 'M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z'
      })
    ]),
    success: () => h('svg', {
      class: 'h-5 w-5',
      fill: 'none',
      stroke: 'currentColor',
      viewBox: '0 0 24 24'
    }, [
      h('path', {
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
        'stroke-width': '2',
        d: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z'
      })
    ]),
    warning: () => h('svg', {
      class: 'h-5 w-5',
      fill: 'none',
      stroke: 'currentColor',
      viewBox: '0 0 24 24'
    }, [
      h('path', {
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
        'stroke-width': '2',
        d: 'M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.664-.833-2.464 0L3.34 16.5c-.77.833.192 2.5 1.732 2.5z'
      })
    ]),
    error: () => h('svg', {
      class: 'h-5 w-5',
      fill: 'none',
      stroke: 'currentColor',
      viewBox: '0 0 24 24'
    }, [
      h('path', {
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
        'stroke-width': '2',
        d: 'M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z'
      })
    ]),
    gray: () => h('svg', {
      class: 'h-5 w-5',
      fill: 'none',
      stroke: 'currentColor',
      viewBox: '0 0 24 24'
    }, [
      h('path', {
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
        'stroke-width': '2',
        d: 'M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z'
      })
    ])
  }
  
  return icons[props.type]
})

const alertClasses = computed(() => {
  const baseClasses = 'rounded-lg p-4'
  
  const variantClasses = {
    filled: {
      primary: 'bg-primary-500 text-white',
      success: 'bg-success-500 text-white',
      warning: 'bg-warning-500 text-white',
      error: 'bg-error-500 text-white',
      gray: 'bg-gray-500 text-white'
    },
    outlined: {
      primary: 'border-2 border-primary-500 text-primary-700 bg-white',
      success: 'border-2 border-success-500 text-success-700 bg-white',
      warning: 'border-2 border-warning-500 text-warning-700 bg-white',
      error: 'border-2 border-error-500 text-error-700 bg-white',
      gray: 'border-2 border-gray-500 text-gray-700 bg-white'
    },
    tonal: {
      primary: 'bg-primary-50 text-primary-800 border border-primary-200',
      success: 'bg-success-50 text-success-800 border border-success-200',
      warning: 'bg-warning-50 text-warning-800 border border-warning-200',
      error: 'bg-error-50 text-error-800 border border-error-200',
      gray: 'bg-gray-50 text-gray-800 border border-gray-200'
    }
  }
  
  return cn(
    baseClasses,
    variantClasses[props.variant][props.type],
    {
      'p-6': props.prominent
    }
  )
})

const iconClasses = computed(() => {
  const colorClasses = {
    filled: {
      primary: 'text-primary-100',
      success: 'text-success-100',
      warning: 'text-warning-100',
      error: 'text-error-100',
      gray: 'text-gray-100'
    },
    outlined: {
      primary: 'text-primary-500',
      success: 'text-success-500',
      warning: 'text-warning-500',
      error: 'text-error-500',
      gray: 'text-gray-500'
    },
    tonal: {
      primary: 'text-primary-600',
      success: 'text-success-600',
      warning: 'text-warning-600',
      error: 'text-error-600',
      gray: 'text-gray-600'
    }
  }
  
  return cn(
    colorClasses[props.variant][props.type],
    {
      'h-6 w-6': props.prominent,
      'h-5 w-5': !props.prominent
    }
  )
})

const titleClasses = computed(() => {
  return cn('font-semibold', {
    'text-lg': props.prominent,
    'text-base': !props.prominent
  })
})

const contentClasses = computed(() => {
  return cn({
    'mt-2 text-sm': props.title,
    'text-sm': !props.title && !props.prominent,
    'text-base': !props.title && props.prominent
  })
})

const closeButtonClasses = computed(() => {
  const baseClasses = 'inline-flex rounded-md p-1.5 focus:outline-none focus:ring-2 focus:ring-offset-2'
  
  const colorClasses = {
    filled: {
      primary: 'text-primary-100 hover:bg-primary-600 focus:ring-primary-300',
      success: 'text-success-100 hover:bg-success-600 focus:ring-success-300',
      warning: 'text-warning-100 hover:bg-warning-600 focus:ring-warning-300',
      error: 'text-error-100 hover:bg-error-600 focus:ring-error-300',
      gray: 'text-gray-100 hover:bg-gray-600 focus:ring-gray-300'
    },
    outlined: {
      primary: 'text-primary-500 hover:bg-primary-50 focus:ring-primary-300',
      success: 'text-success-500 hover:bg-success-50 focus:ring-success-300',
      warning: 'text-warning-500 hover:bg-warning-50 focus:ring-warning-300',
      error: 'text-error-500 hover:bg-error-50 focus:ring-error-300',
      gray: 'text-gray-500 hover:bg-gray-50 focus:ring-gray-300'
    },
    tonal: {
      primary: 'text-primary-600 hover:bg-primary-100 focus:ring-primary-300',
      success: 'text-success-600 hover:bg-success-100 focus:ring-success-300',
      warning: 'text-warning-600 hover:bg-warning-100 focus:ring-warning-300',
      error: 'text-error-600 hover:bg-error-100 focus:ring-error-300',
      gray: 'text-gray-600 hover:bg-gray-100 focus:ring-gray-300'
    }
  }
  
  return cn(baseClasses, colorClasses[props.variant][props.type])
})

function handleClose() {
  dismissed.value = true
  emit('close')
}
</script>