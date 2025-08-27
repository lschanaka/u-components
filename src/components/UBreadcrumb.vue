<template>
  <nav :class="containerClasses" :aria-label="ariaLabel">
    <ol :class="listClasses">
      <li
        v-for="(item, index) in normalizedItems"
        :key="item.value ?? index"
        :class="itemClasses(item, index)"
      >
        <!-- Separator -->
        <div v-if="index > 0" :class="separatorClasses">
          <slot name="separator" :index="index">
            <component :is="separatorIcon" class="h-4 w-4" />
          </slot>
        </div>

        <!-- Breadcrumb Item -->
        <component
          :is="getItemTag(item, index)"
          :href="item.href"
          :to="item.to"
          :class="linkClasses(item, index)"
          :aria-current="isCurrentPage(index) ? 'page' : undefined"
          @click="handleItemClick(item, index, $event)"
        >
          <!-- Icon -->
          <div v-if="item.icon || $slots[`item-${index}-icon`]" class="flex-shrink-0 mr-2">
            <slot :name="`item-${index}-icon`" :item="item" :index="index" :current="isCurrentPage(index)">
              <component v-if="item.icon" :is="item.icon" class="h-4 w-4" />
            </slot>
          </div>

          <!-- Label -->
          <span>
            <slot :name="`item-${index}`" :item="item" :index="index" :current="isCurrentPage(index)">
              {{ item.label }}
            </slot>
          </span>
        </component>
      </li>
    </ol>
  </nav>
</template>

<script setup lang="ts">
import { computed, useSlots } from 'vue'
import { cn } from '@/utils/cn'
import type { Size } from '@/types'

interface BreadcrumbItem {
  label: string
  value?: string | number
  href?: string
  to?: string | object
  icon?: any
  disabled?: boolean
}

interface Props {
  items?: BreadcrumbItem[]
  separator?: 'slash' | 'chevron' | 'arrow'
  size?: Size
  maxItems?: number
  itemsBeforeCollapse?: number
  itemsAfterCollapse?: number
  ariaLabel?: string
  divider?: string
}

const props = withDefaults(defineProps<Props>(), {
  items: () => [],
  separator: 'chevron',
  size: 'md',
  maxItems: undefined,
  itemsBeforeCollapse: 1,
  itemsAfterCollapse: 1,
  ariaLabel: 'Breadcrumb navigation'
})

const emit = defineEmits<{
  'item-click': [item: BreadcrumbItem, index: number, event: Event]
}>()

const slots = useSlots()

const normalizedItems = computed(() => {
  let items = props.items.map((item, index) => ({
    ...item,
    value: item.value ?? index
  }))

  // Handle item collapsing
  if (props.maxItems && items.length > props.maxItems) {
    const beforeCount = Math.max(1, props.itemsBeforeCollapse)
    const afterCount = Math.max(1, props.itemsAfterCollapse)
    
    if (items.length > beforeCount + afterCount) {
      const beforeItems = items.slice(0, beforeCount)
      const afterItems = items.slice(-afterCount)
      
      const ellipsisItem = {
        label: '...',
        value: 'ellipsis',
        disabled: true,
        isEllipsis: true
      }
      
      items = [...beforeItems, ellipsisItem, ...afterItems]
    }
  }

  return items
})

const separatorIcon = computed(() => {
  const icons = {
    slash: {
      template: '<span class="mx-2 text-gray-400">/</span>'
    },
    chevron: {
      template: `
        <svg class="h-4 w-4 text-gray-400 mx-2" fill="currentColor" viewBox="0 0 20 20">
          <path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd" />
        </svg>
      `
    },
    arrow: {
      template: `
        <svg class="h-4 w-4 text-gray-400 mx-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
        </svg>
      `
    }
  }
  
  return icons[props.separator]
})

const containerClasses = computed(() => {
  return cn('flex items-center')
})

const listClasses = computed(() => {
  return cn('flex items-center space-x-0')
})

const itemClasses = (item: BreadcrumbItem & { isEllipsis?: boolean }, index: number) => {
  return cn('flex items-center', {
    'opacity-50': item.disabled && !item.isEllipsis
  })
}

const separatorClasses = computed(() => {
  return cn('flex items-center')
})

const linkClasses = (item: BreadcrumbItem & { isEllipsis?: boolean }, index: number) => {
  const baseClasses = ['flex items-center transition-colors duration-200']
  
  const sizeClasses = {
    xs: 'text-xs',
    sm: 'text-sm',
    md: 'text-sm',
    lg: 'text-base',
    xl: 'text-lg'
  }

  const isLast = isCurrentPage(index)
  const isLink = !!(item.href || item.to) && !item.disabled && !item.isEllipsis

  const stateClasses = {
    'text-gray-900 font-medium cursor-default': isLast,
    'text-gray-500 hover:text-gray-700 cursor-pointer': isLink && !isLast,
    'text-gray-400 cursor-default': item.disabled || item.isEllipsis,
    'underline hover:no-underline': isLink && !isLast
  }

  return cn(baseClasses, sizeClasses[props.size], stateClasses)
}

function getItemTag(item: BreadcrumbItem & { isEllipsis?: boolean }, index: number): string {
  if (item.isEllipsis || item.disabled || isCurrentPage(index)) {
    return 'span'
  }
  
  if (item.to) {
    return 'router-link'
  }
  
  if (item.href) {
    return 'a'
  }
  
  return 'button'
}

function isCurrentPage(index: number): boolean {
  return index === normalizedItems.value.length - 1
}

function handleItemClick(item: BreadcrumbItem & { isEllipsis?: boolean }, index: number, event: Event) {
  if (item.disabled || item.isEllipsis || isCurrentPage(index)) {
    event.preventDefault()
    return
  }
  
  emit('item-click', item, index, event)
}
</script>