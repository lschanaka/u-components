<template>
  <nav :class="containerClasses" role="navigation" aria-label="Pagination">
    <!-- Previous Button -->
    <button
      :class="buttonClasses"
      :disabled="currentPage <= 1"
      @click="goToPage(currentPage - 1)"
      aria-label="Go to previous page"
    >
      <ChevronLeftIcon class="h-4 w-4" />
      <span v-if="showLabels" class="ml-1">{{ prevText }}</span>
    </button>

    <!-- First Page -->
    <button
      v-if="showFirstLast && currentPage > boundaryCount + siblingCount + 1"
      :class="getPageClasses(1)"
      @click="goToPage(1)"
      :aria-label="`Go to page 1`"
    >
      1
    </button>

    <!-- First Ellipsis -->
    <span
      v-if="showFirstLast && currentPage > boundaryCount + siblingCount + 2"
      :class="ellipsisClasses"
    >
      ...
    </span>

    <!-- Page Numbers -->
    <button
      v-for="page in visiblePages"
      :key="page"
      :class="getPageClasses(page)"
      :aria-current="page === currentPage ? 'page' : undefined"
      :aria-label="`Go to page ${page}`"
      @click="goToPage(page)"
    >
      {{ page }}
    </button>

    <!-- Last Ellipsis -->
    <span
      v-if="showFirstLast && currentPage < totalPages - boundaryCount - siblingCount - 1"
      :class="ellipsisClasses"
    >
      ...
    </span>

    <!-- Last Page -->
    <button
      v-if="showFirstLast && currentPage < totalPages - boundaryCount - siblingCount"
      :class="getPageClasses(totalPages)"
      @click="goToPage(totalPages)"
      :aria-label="`Go to page ${totalPages}`"
    >
      {{ totalPages }}
    </button>

    <!-- Next Button -->
    <button
      :class="buttonClasses"
      :disabled="currentPage >= totalPages"
      @click="goToPage(currentPage + 1)"
      aria-label="Go to next page"
    >
      <span v-if="showLabels" class="mr-1">{{ nextText }}</span>
      <ChevronRightIcon class="h-4 w-4" />
    </button>

    <!-- Page Info -->
    <div v-if="showInfo" :class="infoClasses">
      <slot name="info" :current-page="currentPage" :total-pages="totalPages" :total="total" :per-page="perPage">
        Showing {{ startItem }} to {{ endItem }} of {{ total }} results
      </slot>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { cn } from '@/utils/cn'
import type { Color, Size } from '@/types'

interface Props {
  modelValue?: number
  total: number
  perPage?: number
  siblingCount?: number
  boundaryCount?: number
  showFirstLast?: boolean
  showLabels?: boolean
  showInfo?: boolean
  size?: Size
  color?: Color
  variant?: 'default' | 'outline'
  rounded?: boolean
  prevText?: string
  nextText?: string
  disabled?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: 1,
  perPage: 10,
  siblingCount: 1,
  boundaryCount: 1,
  showFirstLast: true,
  showLabels: false,
  showInfo: false,
  size: 'md',
  color: 'primary',
  variant: 'default',
  rounded: false,
  prevText: 'Previous',
  nextText: 'Next',
  disabled: false
})

const emit = defineEmits<{
  'update:modelValue': [page: number]
  'page-change': [page: number]
}>()

const currentPage = computed(() => props.modelValue)
const totalPages = computed(() => Math.ceil(props.total / props.perPage))

const startItem = computed(() => {
  return Math.min((currentPage.value - 1) * props.perPage + 1, props.total)
})

const endItem = computed(() => {
  return Math.min(currentPage.value * props.perPage, props.total)
})

const visiblePages = computed(() => {
  const start = Math.max(1, currentPage.value - props.siblingCount)
  const end = Math.min(totalPages.value, currentPage.value + props.siblingCount)
  
  const pages: number[] = []
  for (let i = start; i <= end; i++) {
    pages.push(i)
  }
  
  return pages
})

const containerClasses = computed(() => {
  const baseClasses = ['flex items-center']
  
  const variantClasses = {
    default: 'space-x-1',
    outline: 'space-x-1'
  }
  
  return cn(
    baseClasses,
    variantClasses[props.variant],
    { 'opacity-50 pointer-events-none': props.disabled }
  )
})

const baseButtonClasses = computed(() => {
  const sizeClasses = {
    xs: 'px-2 py-1 text-xs',
    sm: 'px-2.5 py-1.5 text-xs',
    md: 'px-3 py-2 text-sm',
    lg: 'px-4 py-2 text-base',
    xl: 'px-5 py-3 text-lg'
  }

  const shapeClasses = {
    'rounded-md': !props.rounded,
    'rounded-full': props.rounded
  }

  return cn(
    'inline-flex items-center justify-center font-medium transition-all duration-200',
    'focus:outline-none focus:ring-2 focus:ring-offset-2',
    `focus:ring-${props.color}-500`,
    'disabled:opacity-50 disabled:cursor-not-allowed',
    sizeClasses[props.size],
    shapeClasses
  )
})

const buttonClasses = computed(() => {
  const variantClasses = {
    default: `bg-white border border-gray-300 text-gray-700 hover:bg-gray-50`,
    outline: `border border-gray-300 text-gray-700 hover:bg-gray-50`
  }

  return cn(baseButtonClasses.value, variantClasses[props.variant])
})

const ellipsisClasses = computed(() => {
  const sizeClasses = {
    xs: 'px-2 py-1 text-xs',
    sm: 'px-2.5 py-1.5 text-xs',
    md: 'px-3 py-2 text-sm',
    lg: 'px-4 py-2 text-base',
    xl: 'px-5 py-3 text-lg'
  }

  return cn('inline-flex items-center justify-center text-gray-500', sizeClasses[props.size])
})

const infoClasses = computed(() => {
  const sizeClasses = {
    xs: 'text-xs ml-4',
    sm: 'text-xs ml-4',
    md: 'text-sm ml-6',
    lg: 'text-sm ml-6',
    xl: 'text-base ml-8'
  }

  return cn('text-gray-700', sizeClasses[props.size])
})

function getPageClasses(page: number): string {
  const isActive = page === currentPage.value
  
  const activeClasses = {
    default: `bg-${props.color}-600 border-${props.color}-600 text-white hover:bg-${props.color}-700`,
    outline: `border-${props.color}-600 bg-${props.color}-600 text-white hover:bg-${props.color}-700`
  }

  const inactiveClasses = {
    default: 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50',
    outline: 'border-gray-300 text-gray-700 hover:bg-gray-50'
  }

  return cn(
    baseButtonClasses.value,
    isActive ? activeClasses[props.variant] : inactiveClasses[props.variant],
    { 'z-10 relative': isActive }
  )
}

function goToPage(page: number) {
  if (page < 1 || page > totalPages.value || page === currentPage.value || props.disabled) {
    return
  }
  
  emit('update:modelValue', page)
  emit('page-change', page)
}

// Icons
const ChevronLeftIcon = {
  template: `
    <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
    </svg>
  `
}

const ChevronRightIcon = {
  template: `
    <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
    </svg>
  `
}
</script>