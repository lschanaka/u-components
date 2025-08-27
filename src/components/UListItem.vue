<template>
  <component
    :is="component"
    :to="to"
    :href="href"
    :class="itemClasses"
    :disabled="disabled"
    @click="handleClick"
  >
    <!-- Leading content -->
    <div v-if="hasLeading" :class="leadingClasses">
      <slot name="prepend">
        <UAvatar v-if="avatar" :src="avatar" :alt="title" :size="avatarSize" />
        <div v-else-if="icon" :class="iconClasses">
          <component :is="icon" class="w-full h-full" />
        </div>
      </slot>
    </div>

    <!-- Main content -->
    <div :class="contentClasses">
      <div v-if="title" :class="titleClasses">
        {{ title }}
      </div>
      <div v-if="subtitle" :class="subtitleClasses">
        {{ subtitle }}
      </div>
      <slot />
    </div>

    <!-- Trailing content -->
    <div v-if="hasTrailing" :class="trailingClasses">
      <slot name="append">
        <div v-if="value" :class="valueClasses">
          {{ value }}
        </div>
        <UChip v-if="chip" :color="chipColor" size="sm">
          {{ chip }}
        </UChip>
        <div v-if="trailingIcon" :class="iconClasses">
          <component :is="trailingIcon" class="w-full h-full" />
        </div>
      </slot>
    </div>
  </component>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { cn } from '@/utils/cn'
import UAvatar from './UAvatar.vue'
import UChip from './UChip.vue'
import type { Size, Color } from '@/types'

interface Props {
  title?: string
  subtitle?: string
  value?: string
  avatar?: string
  icon?: any
  trailingIcon?: any
  chip?: string
  chipColor?: Color
  to?: string
  href?: string
  size?: Size
  disabled?: boolean
  active?: boolean
  dense?: boolean
  lines?: 'one' | 'two' | 'three'
}

const props = withDefaults(defineProps<Props>(), {
  size: 'md',
  disabled: false,
  active: false,
  dense: false,
  lines: 'two',
  chipColor: 'primary'
})

const emit = defineEmits<{
  click: [event: Event]
}>()

// Computed
const component = computed(() => {
  if (props.to) return 'router-link'
  if (props.href) return 'a'
  return 'div'
})

const hasLeading = computed(() => props.avatar || props.icon || !!slots.prepend)
const hasTrailing = computed(() => props.value || props.chip || props.trailingIcon || !!slots.append)

const avatarSize = computed(() => {
  const sizes = {
    xs: 'xs',
    sm: 'sm',
    md: 'sm',
    lg: 'md',
    xl: 'lg'
  }
  return sizes[props.size] as Size
})

// Classes
const itemClasses = computed(() => {
  const baseClasses = [
    'flex items-center w-full transition-colors duration-200',
    'hover:bg-gray-50 active:bg-gray-100',
    'focus:outline-none focus:bg-gray-50'
  ]

  const sizeClasses = {
    xs: props.dense ? 'px-2 py-1' : 'px-3 py-2',
    sm: props.dense ? 'px-2 py-1.5' : 'px-3 py-2.5',
    md: props.dense ? 'px-3 py-2' : 'px-4 py-3',
    lg: props.dense ? 'px-3 py-2.5' : 'px-4 py-3.5',
    xl: props.dense ? 'px-4 py-3' : 'px-5 py-4'
  }

  const stateClasses = {
    'bg-primary-50 text-primary-700 hover:bg-primary-100': props.active,
    'opacity-50 cursor-not-allowed hover:bg-transparent': props.disabled,
    'cursor-pointer': !props.disabled && (props.to || props.href || hasClickHandler.value)
  }

  return cn(baseClasses, sizeClasses[props.size], stateClasses)
})

const leadingClasses = computed(() => {
  const sizeClasses = {
    xs: 'mr-2',
    sm: 'mr-2',
    md: 'mr-3',
    lg: 'mr-3',
    xl: 'mr-4'
  }
  
  return cn('flex-shrink-0 flex items-center', sizeClasses[props.size])
})

const contentClasses = computed(() => 'flex-1 min-w-0')

const trailingClasses = computed(() => {
  const sizeClasses = {
    xs: 'ml-2',
    sm: 'ml-2',
    md: 'ml-3',
    lg: 'ml-3',
    xl: 'ml-4'
  }
  
  return cn('flex-shrink-0 flex items-center', sizeClasses[props.size])
})

const titleClasses = computed(() => {
  const sizeClasses = {
    xs: 'text-xs',
    sm: 'text-sm',
    md: 'text-sm',
    lg: 'text-base',
    xl: 'text-lg'
  }

  return cn(
    'font-medium text-gray-900 truncate',
    sizeClasses[props.size],
    { 'line-clamp-2': props.lines === 'two' || props.lines === 'three' }
  )
})

const subtitleClasses = computed(() => {
  const sizeClasses = {
    xs: 'text-xs',
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-sm',
    xl: 'text-base'
  }

  const lineClasses = {
    one: 'truncate',
    two: 'line-clamp-1',
    three: 'line-clamp-2'
  }

  return cn(
    'text-gray-500 mt-0.5',
    sizeClasses[props.size],
    lineClasses[props.lines]
  )
})

const valueClasses = computed(() => {
  const sizeClasses = {
    xs: 'text-xs',
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-sm',
    xl: 'text-base'
  }

  return cn('text-gray-600 font-medium', sizeClasses[props.size])
})

const iconClasses = computed(() => {
  const sizeClasses = {
    xs: 'w-4 h-4',
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6',
    xl: 'w-6 h-6'
  }

  return cn('text-gray-400', sizeClasses[props.size])
})

const hasClickHandler = computed(() => {
  return emit && Object.keys(emit).includes('click')
})

// Methods
function handleClick(event: Event) {
  if (!props.disabled) {
    emit('click', event)
  }
}

// Expose slots
const slots = defineSlots<{
  prepend?: () => any
  append?: () => any
  default?: () => any
}>()
</script>