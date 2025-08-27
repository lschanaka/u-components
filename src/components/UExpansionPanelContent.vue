<template>
  <div :class="contentClasses">
    <slot />
  </div>
</template>

<script setup lang="ts">
import { computed, inject } from 'vue'
import { cn } from '@/utils/cn'
import type { Size } from '@/types'

interface Props {
  eager?: boolean
  size?: Size
}

const props = withDefaults(defineProps<Props>(), {
  eager: false,
  size: 'md'
})

// Injection from parent expansion panels
const expansionPanels = inject('expansionPanels', null)

// Computed
const contentClasses = computed(() => {
  const size = props.size || expansionPanels?.size || 'md'
  
  const sizeClasses = {
    xs: 'px-4 py-2',
    sm: 'px-4 py-3',
    md: 'px-4 py-4',
    lg: 'px-6 py-5',
    xl: 'px-8 py-6'
  }

  return cn(
    'bg-white border-t border-gray-100',
    sizeClasses[size]
  )
})
</script>