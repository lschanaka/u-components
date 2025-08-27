<template>
  <span :class="badgeClasses" v-bind="$attrs">
    <slot />
  </span>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useVariants } from '@/composables/useVariants'
import { cn } from '@/utils/cn'
import type { ComponentProps } from '@/types'

interface Props extends ComponentProps {
  pill?: boolean
  dot?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  size: 'sm',
  color: 'primary',
  variant: 'solid',
  pill: false,
  dot: false
})

const { classes } = useVariants(props.size, props.color, props.variant, 'button')

const badgeClasses = computed(() => {
  return cn(
    'inline-flex items-center font-medium',
    {
      'rounded-full': props.pill,
      'rounded': !props.pill,
      'h-2 w-2 p-0': props.dot,
      'px-2 py-0.5 text-xs': props.size === 'xs' && !props.dot,
      'px-2.5 py-0.5 text-xs': props.size === 'sm' && !props.dot,
      'px-3 py-1 text-sm': props.size === 'md' && !props.dot,
      'px-3 py-1 text-base': props.size === 'lg' && !props.dot,
      'px-4 py-1.5 text-base': props.size === 'xl' && !props.dot
    },
    classes.value.replace('transition-colors duration-200', '').replace('focus:outline-none focus:ring-2 focus:ring-offset-2', '')
  )
})
</script>