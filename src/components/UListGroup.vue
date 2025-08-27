<template>
  <div :class="groupClasses">
    <!-- Header with optional expand/collapse -->
    <div v-if="hasHeader" :class="headerClasses" @click="handleHeaderClick">
      <div class="flex items-center flex-1 min-w-0">
        <!-- Leading content -->
        <div v-if="hasLeading" :class="leadingClasses">
          <slot name="prepend">
            <UAvatar v-if="avatar" :src="avatar" :alt="title" size="sm" />
            <div v-else-if="icon" class="w-5 h-5 text-gray-400">
              <component :is="icon" class="w-full h-full" />
            </div>
          </slot>
        </div>

        <!-- Title and subtitle -->
        <div class="flex-1 min-w-0">
          <div v-if="title" class="font-semibold text-gray-900 text-sm truncate">
            {{ title }}
          </div>
          <div v-if="subtitle" class="text-xs text-gray-500 truncate mt-0.5">
            {{ subtitle }}
          </div>
        </div>

        <!-- Trailing content -->
        <div v-if="hasTrailing" :class="trailingClasses">
          <slot name="append">
            <UBadge v-if="badge" :color="badgeColor" size="sm">
              {{ badge }}
            </UBadge>
            <div v-if="collapsible" class="w-5 h-5 text-gray-400 transition-transform duration-200" 
                 :class="{ 'rotate-180': isExpanded }">
              <ChevronDownIcon class="w-full h-full" />
            </div>
          </slot>
        </div>
      </div>
    </div>

    <!-- Collapsible content -->
    <div v-if="!collapsible || isExpanded" :class="contentClasses">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, useSlots } from 'vue'
import { cn } from '@/utils/cn'
import UAvatar from './UAvatar.vue'
import UBadge from './UBadge.vue'
import type { Color } from '@/types'

interface Props {
  title?: string
  subtitle?: string
  avatar?: string
  icon?: any
  badge?: string
  badgeColor?: Color
  collapsible?: boolean
  expanded?: boolean
  dense?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  badgeColor: 'primary',
  collapsible: false,
  expanded: true,
  dense: false
})

const emit = defineEmits<{
  'update:expanded': [value: boolean]
  toggle: [expanded: boolean]
}>()

const slots = useSlots()

// State
const isExpanded = ref(props.expanded)

// Computed
const hasHeader = computed(() => 
  props.title || props.subtitle || hasLeading.value || hasTrailing.value
)

const hasLeading = computed(() => 
  props.avatar || props.icon || !!slots.prepend
)

const hasTrailing = computed(() => 
  props.badge || props.collapsible || !!slots.append
)

// Classes
const groupClasses = computed(() => 'w-full')

const headerClasses = computed(() => {
  return cn(
    'flex items-center',
    props.dense ? 'px-3 py-2' : 'px-4 py-3',
    {
      'cursor-pointer hover:bg-gray-50 transition-colors duration-200': props.collapsible,
      'border-b border-gray-200': hasHeader.value && !props.dense
    }
  )
})

const leadingClasses = computed(() => 'flex-shrink-0 mr-3')

const trailingClasses = computed(() => 
  cn('flex-shrink-0 flex items-center space-x-2 ml-3')
)

const contentClasses = computed(() => {
  return cn({
    'border-l-2 border-gray-100 ml-6': hasLeading.value && !props.dense
  })
})

// Methods
function handleHeaderClick() {
  if (props.collapsible) {
    isExpanded.value = !isExpanded.value
    emit('update:expanded', isExpanded.value)
    emit('toggle', isExpanded.value)
  }
}

// Icons
const ChevronDownIcon = {
  template: `
    <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
    </svg>
  `
}
</script>