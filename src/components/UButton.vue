<template>
  <button
    :class="buttonClasses"
    :disabled="disabled || loading"
    v-bind="$attrs"
    @click="handleClick"
  >
    <span v-if="loading" class="animate-spin mr-2">
      <svg class="h-4 w-4" viewBox="0 0 24 24">
        <circle
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          stroke-width="4"
          fill="none"
          class="opacity-25"
        />
        <path
          fill="currentColor"
          d="M4 12a8 8 0 018-8v8z"
          class="opacity-75"
        />
      </svg>
    </span>
    
    <slot v-if="!loading" name="leading" />
    
    <span v-if="!icon || $slots.default">
      <slot />
    </span>
    
    <slot v-if="!loading" name="trailing" />
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useVariants } from '@/composables/useVariants'
import { cn } from '@/utils/cn'
import type { ButtonProps } from '@/types'

interface Props extends ButtonProps {
  to?: string
  href?: string
}

const props = withDefaults(defineProps<Props>(), {
  size: 'md',
  color: 'primary',
  variant: 'solid',
  disabled: false,
  loading: false,
  block: false,
  square: false,
  pill: false,
  icon: false
})

const emit = defineEmits<{
  click: [event: MouseEvent]
}>()

const { classes } = useVariants(props.size, props.color, props.variant, 'button')

const buttonClasses = computed(() => {
  return cn(
    classes.value,
    {
      'w-full': props.block,
      'aspect-square': props.square,
      'rounded-full': props.pill,
      'p-2': props.icon && props.size === 'md',
      'p-1.5': props.icon && props.size === 'sm',
      'p-1': props.icon && props.size === 'xs',
      'p-2.5': props.icon && props.size === 'lg',
      'p-3': props.icon && props.size === 'xl',
      'disabled:hover:bg-current disabled:active:bg-current': props.disabled || props.loading
    }
  )
})

function handleClick(event: MouseEvent) {
  if (!props.disabled && !props.loading) {
    emit('click', event)
  }
}
</script>