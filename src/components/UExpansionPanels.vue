<template>
  <div :class="panelsClasses">
    <slot />
  </div>
</template>

<script setup lang="ts">
import { computed, provide, ref } from 'vue'
import { cn } from '@/utils/cn'
import type { Size, Color } from '@/types'

interface Props {
  modelValue?: number | number[]
  multiple?: boolean
  accordion?: boolean
  variant?: 'default' | 'inset' | 'popout'
  size?: Size
  disabled?: boolean
  mandatory?: boolean
  readonly?: boolean
  flat?: boolean
  tile?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'default',
  size: 'md',
  disabled: false,
  multiple: false,
  accordion: false,
  mandatory: false,
  readonly: false,
  flat: false,
  tile: false
})

const emit = defineEmits<{
  'update:modelValue': [value: number | number[]]
  change: [value: number | number[]]
}>()

// Internal state
const openPanels = ref<Set<number>>(new Set())
const panelCount = ref(0)

// Computed
const panelsClasses = computed(() => {
  const baseClasses = [
    'w-full'
  ]

  const variantClasses = {
    default: 'space-y-0',
    inset: 'space-y-4 px-4',
    popout: 'space-y-2'
  }

  const stateClasses = {
    'border border-gray-200 rounded-lg overflow-hidden': !props.flat && !props.tile,
    'rounded-none': props.tile,
    'shadow-sm': !props.flat && props.variant === 'default',
    'opacity-60 pointer-events-none': props.disabled
  }

  return cn(baseClasses, variantClasses[props.variant], stateClasses)
})

// Methods
function registerPanel() {
  return panelCount.value++
}

function togglePanel(panelId: number) {
  if (props.disabled || props.readonly) return

  const newOpenPanels = new Set(openPanels.value)
  
  if (props.multiple) {
    if (newOpenPanels.has(panelId)) {
      if (!props.mandatory || newOpenPanels.size > 1) {
        newOpenPanels.delete(panelId)
      }
    } else {
      newOpenPanels.add(panelId)
    }
  } else {
    if (newOpenPanels.has(panelId)) {
      if (!props.mandatory) {
        newOpenPanels.clear()
      }
    } else {
      newOpenPanels.clear()
      newOpenPanels.add(panelId)
    }
  }

  openPanels.value = newOpenPanels
  
  const value = props.multiple ? Array.from(newOpenPanels) : Array.from(newOpenPanels)[0] ?? -1
  emit('update:modelValue', value)
  emit('change', value)
}

function isPanelOpen(panelId: number): boolean {
  return openPanels.value.has(panelId)
}

// Initialize from modelValue
if (props.modelValue !== undefined) {
  if (Array.isArray(props.modelValue)) {
    openPanels.value = new Set(props.modelValue)
  } else if (props.modelValue >= 0) {
    openPanels.value = new Set([props.modelValue])
  }
}

// Provide context to child panels
provide('expansionPanels', {
  registerPanel,
  togglePanel,
  isPanelOpen,
  variant: props.variant,
  size: props.size,
  disabled: props.disabled,
  readonly: props.readonly,
  flat: props.flat,
  tile: props.tile
})
</script>