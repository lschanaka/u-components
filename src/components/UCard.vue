<template>
  <div :class="cardClasses" v-bind="$attrs">
    <header v-if="$slots.header" :class="headerClasses">
      <slot name="header" />
    </header>
    
    <div class="px-6 py-4">
      <slot />
    </div>
    
    <footer v-if="$slots.footer" class="px-6 py-4 border-t border-gray-200">
      <slot name="footer" />
    </footer>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { cn } from '@/utils/cn'
import type { CardProps } from '@/types'

const props = withDefaults(defineProps<CardProps>(), {
  elevated: false,
  outlined: false,
  flat: false,
  headerAlign: 'left'
})

const headerClasses = computed(() => {
  return cn(
    'flex items-center px-6 py-4 border-b border-gray-200',
    {
      'justify-start': props.headerAlign === 'left',
      'justify-center': props.headerAlign === 'center',
      'justify-end': props.headerAlign === 'right'
    }
  )
})

const cardClasses = computed(() => {
  return cn(
    'bg-white rounded-lg overflow-hidden',
    {
      'shadow-elevation-2': props.elevated && !props.flat && !props.outlined,
      'border border-gray-200': props.outlined && !props.flat,
      'shadow-none border-none': props.flat
    }
  )
})
</script>