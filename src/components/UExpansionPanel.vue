<template>
  <div :class="panelClasses">
    <!-- Header -->
    <div 
      :class="headerClasses"
      @click="handleToggle"
      @keydown.enter="handleToggle"
      @keydown.space.prevent="handleToggle"
      :tabindex="isInteractive ? 0 : -1"
      role="button"
      :aria-expanded="isOpen"
      :aria-disabled="isDisabled"
    >
      <!-- Custom header slot or default header -->
      <slot name="header" :open="isOpen" :toggle="handleToggle">
        <UExpansionPanelHeader
          :title="title"
          :subtitle="subtitle"
          :icon="icon"
          :avatar="avatar"
          :color="color"
          :disabled="isDisabled"
          :readonly="isReadonly"
          :hide-actions="hideActions"
          :open="isOpen"
        />
      </slot>
    </div>

    <!-- Content -->
    <transition
      name="expansion"
      @enter="onEnter"
      @after-enter="onAfterEnter"
      @leave="onLeave"
      @after-leave="onAfterLeave"
    >
      <div v-show="isOpen" :class="contentWrapperClasses">
        <slot name="content" :open="isOpen">
          <UExpansionPanelContent>
            <slot />
          </UExpansionPanelContent>
        </slot>
      </div>
    </transition>
  </div>
</template>

<script setup lang="ts">
import { computed, inject, onMounted, ref } from 'vue'
import { cn } from '@/utils/cn'
import UExpansionPanelHeader from './UExpansionPanelHeader.vue'
import UExpansionPanelContent from './UExpansionPanelContent.vue'
import type { Color } from '@/types'

interface Props {
  title?: string
  subtitle?: string
  icon?: any
  avatar?: string
  color?: Color
  disabled?: boolean
  readonly?: boolean
  hideActions?: boolean
  eager?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  color: 'primary',
  disabled: false,
  readonly: false,
  hideActions: false,
  eager: false
})

const emit = defineEmits<{
  click: [event: Event]
  toggle: [open: boolean]
}>()

// Injection from parent
const expansionPanels = inject('expansionPanels', null)

// Internal state
const panelId = ref(-1)
const contentHeight = ref('0px')

// Computed
const isOpen = computed(() => 
  expansionPanels?.isPanelOpen(panelId.value) ?? false
)

const isDisabled = computed(() => 
  props.disabled || expansionPanels?.disabled || false
)

const isReadonly = computed(() => 
  props.readonly || expansionPanels?.readonly || false
)

const isInteractive = computed(() => 
  !isDisabled.value && !isReadonly.value
)

const panelClasses = computed(() => {
  const variant = expansionPanels?.variant || 'default'
  const flat = expansionPanels?.flat || false
  const tile = expansionPanels?.tile || false

  const baseClasses = [
    'w-full transition-all duration-300'
  ]

  const variantClasses = {
    default: '',
    inset: cn(
      'rounded-lg border border-gray-200 shadow-sm',
      { 'shadow-md': isOpen.value }
    ),
    popout: cn(
      'rounded-lg border border-gray-200',
      { 'shadow-lg scale-[1.02] z-10': isOpen.value }
    )
  }

  const stateClasses = {
    'border-t border-gray-200': variant === 'default' && panelId.value > 0,
    'opacity-60': isDisabled.value,
    'bg-white': !flat,
    'rounded-none': tile,
    'overflow-hidden': variant !== 'popout'
  }

  return cn(baseClasses, variantClasses[variant], stateClasses)
})

const headerClasses = computed(() => {
  return cn(
    'w-full transition-colors duration-200',
    {
      'cursor-pointer': isInteractive.value,
      'cursor-not-allowed': isDisabled.value,
      'hover:bg-gray-50 active:bg-gray-100': isInteractive.value,
      'focus:outline-none focus:bg-gray-50': isInteractive.value,
      'bg-gray-50': isOpen.value && !isDisabled.value
    }
  )
})

const contentWrapperClasses = computed(() => {
  return cn('overflow-hidden')
})

// Methods
function handleToggle(event?: Event) {
  if (!isInteractive.value) return
  
  if (event) {
    emit('click', event)
  }
  
  expansionPanels?.togglePanel(panelId.value)
  emit('toggle', !isOpen.value)
}

// Animation methods
function onEnter(el: Element) {
  const element = el as HTMLElement
  element.style.height = '0px'
  element.offsetHeight // force reflow
  element.style.height = element.scrollHeight + 'px'
}

function onAfterEnter(el: Element) {
  const element = el as HTMLElement
  element.style.height = 'auto'
}

function onLeave(el: Element) {
  const element = el as HTMLElement
  element.style.height = element.scrollHeight + 'px'
  element.offsetHeight // force reflow
  element.style.height = '0px'
}

function onAfterLeave(el: Element) {
  const element = el as HTMLElement
  element.style.height = 'auto'
}

// Register panel on mount
onMounted(() => {
  if (expansionPanels) {
    panelId.value = expansionPanels.registerPanel()
  }
})
</script>

<style scoped>
.expansion-enter-active,
.expansion-leave-active {
  transition: height 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.expansion-enter-from,
.expansion-leave-to {
  height: 0px !important;
}
</style>