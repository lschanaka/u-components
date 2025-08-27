<template>
  <div :class="groupClasses">
    <div v-if="title" :class="headerClasses">
      {{ title }}
    </div>
    <slot />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { cn } from '@/utils/cn'
import type { Size } from '@/types'

interface Props {
  title?: string
  size?: Size
  dense?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  size: 'md',
  dense: false
})

const groupClasses = computed(() => {
  return cn('w-full')
})

const headerClasses = computed(() => {
  const sizeClasses = {
    xs: 'text-xs',
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-sm',
    xl: 'text-base'
  }

  return cn(
    'font-semibold text-gray-500 uppercase tracking-wider',
    sizeClasses[props.size],
    props.dense ? 'px-3 py-2' : 'px-4 py-3'
  )
})
</script>