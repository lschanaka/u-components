<template>
  <div :class="avatarClasses" v-bind="$attrs">
    <img
      v-if="src && !imageError"
      :src="src"
      :alt="alt"
      class="h-full w-full object-cover"
      @error="handleImageError"
    />
    
    <span
      v-else-if="text"
      :class="textClasses"
    >
      {{ displayText }}
    </span>
    
    <svg
      v-else
      class="h-full w-full text-gray-300"
      fill="currentColor"
      viewBox="0 0 24 24"
    >
      <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
    </svg>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { cn } from '@/utils/cn'
import type { Size } from '@/types'

interface Props {
  src?: string
  alt?: string
  text?: string
  size?: Size
  square?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  size: 'md',
  square: false
})

const imageError = ref(false)

const avatarClasses = computed(() => {
  return cn(
    'inline-block bg-gray-100 overflow-hidden',
    {
      'rounded-full': !props.square,
      'rounded-md': props.square,
      'h-6 w-6': props.size === 'xs',
      'h-8 w-8': props.size === 'sm',
      'h-10 w-10': props.size === 'md',
      'h-12 w-12': props.size === 'lg',
      'h-16 w-16': props.size === 'xl'
    }
  )
})

const textClasses = computed(() => {
  return cn(
    'h-full w-full flex items-center justify-center bg-gray-500 text-white font-medium',
    {
      'text-xs': props.size === 'xs' || props.size === 'sm',
      'text-sm': props.size === 'md',
      'text-base': props.size === 'lg',
      'text-lg': props.size === 'xl'
    }
  )
})

const displayText = computed(() => {
  if (!props.text) return ''
  
  return props.text
    .split(' ')
    .map(word => word.charAt(0))
    .slice(0, 2)
    .join('')
    .toUpperCase()
})

function handleImageError() {
  imageError.value = true
}
</script>